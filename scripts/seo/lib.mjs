// Construtores AEO/GEO: a partir de UM registro de página (pages.mjs) produzem
//  - buildHead(): bloco <head> (meta social/article + JSON-LD @graph + GA4 + aeo.css)
//  - buildBody(): seção visível "Em síntese" + FAQ (quando a página tem tldr/faq)
//  - buildMd():   companion Markdown limpo para ingestão por LLMs
// Tudo determinístico → reexecutável. JSON-LD via JSON.stringify (escapado).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PERSON, PERSON_PROFILE, WEBSITE } from './identity.mjs';
import { mainToMarkdown } from './html-to-md.mjs';
import { EDITORIAL } from '../editorial/editorial.data.mjs';
import { temaPrincipal } from '../catalogo/dados.mjs';

const SRC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src');

const PAGE_SUBTYPES = new Set(['CollectionPage', 'AboutPage', 'ProfilePage', 'WebPage']);

// A home é `https://.../`, não `https://.../index`: o canonical precisa apontar
// para a URL que o sitemap e os links internos usam, senão o Google trata a raiz
// como "página alternativa com tag canônica adequada" e indexa a outra.
export const pageUrl = (slug) => (slug === 'index' ? `${SITE.origin}/` : `${SITE.origin}/${slug}`);

function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
// Mini-rich p/ texto visível: escapa tudo, depois habilita **negrito**, *itálico*
// e [texto](url).
//
// O itálico entra DEPOIS do negrito e por isso não o quebra: quando chega aqui,
// os `**` já viraram <strong> e não sobrou asterisco duplo para o padrão simples
// capturar. Sem esta linha, um `*termo*` no SSOT chegava ao leitor com os
// asteriscos literais — visível hoje em duas páginas.
function rich(s = '') {
  let h = esc(s);
  h = h.replace(/\[([^\]]+)\]\(([^)]+)\)/g,
    (_, t, u) => `<a href="${esc(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Não abre itálico em `*/*` (curinga do cabeçalho Accept): o asterisco não pode vir
  // antes de `/` ou espaço, nem depois de `/` ou de uma palavra.
  h = h.replace(/(?<![/\w])\*(?![\s/*])([^*\n]*[^*\s/\n])\*/g, '<em>$1</em>');
  return h;
}

// ----------------------------------------------------------------------------
// JSON-LD @graph
// ----------------------------------------------------------------------------
// "AAAA-MM-DD" → "AAAA-MM-DDTHH:MM:SS-03:00" (ISO 8601 com fuso de Brasília).
// Valor que já traz hora passa sem mudança.
export function profileDateTime(d, hora) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  return `${d}T${hora}-03:00`;
}

export function buildGraph(p) {
  const url = pageUrl(p.slug);
  const img = `${SITE.origin}/og-${p.slug}.png`;
  const isSubtype = PAGE_SUBTYPES.has(p.type);

  const webpage = {
    '@type': isSubtype ? ['WebPage', p.type] : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: p.title,
    isPartOf: { '@id': WEBSITE['@id'] },
    inLanguage: SITE.lang,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    primaryImageOfPage: img,
    breadcrumb: { '@id': `${url}#breadcrumb` },
  };
  if (p.tldr) webpage.speakable = { '@type': 'SpeakableSpecification', cssSelector: ['.aeo-tldr'] };

  const graph = [WEBSITE, PERSON, webpage];

  // Nó de conteúdo (Article-like) só quando o tipo não é um subtipo de WebPage.
  if (!isSubtype) {
    const article = {
      '@type': p.type, // TechArticle | Article | ...
      '@id': `${url}#article`,
      isPartOf: { '@id': webpage['@id'] },
      mainEntityOfPage: { '@id': webpage['@id'] },
      headline: p.headline || p.title,
      description: p.description,
      author: { '@id': PERSON['@id'] },
      publisher: { '@id': PERSON['@id'] },
      datePublished: p.datePublished,
      dateModified: p.dateModified,
      inLanguage: SITE.lang,
      image: img,
      isAccessibleForFree: true,
    };
    if (p.keywords?.length) article.keywords = p.keywords.join(', ');
    if (p.codeRepository) article.codeRepository = p.codeRepository;
    if (p.programmingLanguage) article.programmingLanguage = p.programmingLanguage;
    if (p.about?.length) article.about = p.about.map((a) => ({ '@type': 'Thing', name: a.name, ...(a.sameAs ? { sameAs: a.sameAs } : {}) }));
    if (p.mentions?.length) article.mentions = p.mentions.map((m) => ({ '@type': 'Thing', name: m }));
    if (p.teaches?.length) article.teaches = p.teaches;
    if (p.audience) article.audience = { '@type': 'Audience', audienceType: p.audience };
    if (p.citation?.length) article.citation = p.citation.map((c) => ({ '@type': 'CreativeWork', name: c.name, ...(c.url ? { url: c.url } : {}) }));
    webpage.mainEntity = { '@id': article['@id'] };
    graph.push(article);
  } else if (p.type === 'ProfilePage') {
    webpage.mainEntity = { '@id': PERSON['@id'] };
    // O Google valida dateCreated/dateModified da ProfilePage como DateTime:
    // data sem hora ("2026-09-22") gera "valor de datetime não é válido" no
    // Search Console. Mesma hora e fuso das metas article:*_time.
    webpage.dateCreated = profileDateTime(p.datePublished, '08:00:00');
    webpage.datePublished = webpage.dateCreated;
    webpage.dateModified = profileDateTime(p.dateModified, '10:00:00');
    // Aqui o Person é a entidade principal: troca o nó enxuto pelo completo
    // (mesmo @id), com formação e diploma verificável.
    graph[graph.indexOf(PERSON)] = PERSON_PROFILE;
  } else if (p.itemList?.length) {
    webpage.mainEntity = { '@id': `${url}#itemlist` };
  } else {
    webpage.mainEntity = { '@id': webpage['@id'] };
  }

  // Breadcrumb: Início → Conteúdos → tema principal → página (a home e o catálogo param antes).
  // O tema é o mesmo do caminho visível (scripts/gen-cabecalho.mjs, NAV-05).
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.origin}/` }];
  if (p.slug !== 'index' && p.slug !== 'catalogo') {
    crumbs.push({ '@type': 'ListItem', position: 2, name: 'Conteúdos', item: `${SITE.origin}/catalogo` });
    const tema = temaPrincipal(p.slug);
    if (tema) crumbs.push({ '@type': 'ListItem', position: 3, name: tema.nome, item: `${SITE.origin}/temas/${tema.id}` });
    crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: p.breadcrumbName || p.title });
  } else if (p.slug === 'catalogo') {
    crumbs.push({ '@type': 'ListItem', position: 2, name: 'Conteúdos' });
  }
  graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs });

  if (p.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: p.faq.map((f) => ({
        '@type': 'Question', name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  if (p.terms?.length) {
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': `${url}#glossario`,
      name: `Glossário — ${p.title}`,
      inLanguage: SITE.lang,
      hasDefinedTerm: p.terms.map((t) => ({
        '@type': 'DefinedTerm', '@id': `${url}#g-${t.slug}`, name: t.name, description: t.def,
      })),
    });
  }
  if (p.itemList?.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#itemlist`,
      itemListElement: p.itemList.map((it, i) => ({
        '@type': 'ListItem', position: i + 1, name: it.name, url: it.url,
      })),
    });
  }
  // Nós prontos específicos da página (ex.: ItemList de certificações da home).
  if (p.extraGraph?.length) graph.push(...p.extraGraph);
  // `p.video` NÃO vira VideoObject. Nestas páginas o vídeo complementa o texto,
  // e o Google só indexa vídeo em página de exibição ("Vídeo não está em uma
  // página de exibição", Search Console, 2026-11-22). A página de exibição de
  // cada vídeo é a ficha /videos/<slug>, gerada por scripts/gen-videos.mjs.
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Consent Mode v2 com tudo negado, mais a escolha já gravada (cookie-consent.js, CONSENT_VERSION 2.0). */
const CONSENT_DEFAULT = `gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500 });
window.__consentDefault = true;
try {
var cc = JSON.parse(localStorage.getItem('consent_v') || 'null');
if (cc && cc.v === '2.0' && cc.categories) {
var mk = cc.categories.marketing ? 'granted' : 'denied';
gtag('consent', 'update', { ad_storage: mk, ad_user_data: mk, ad_personalization: cc.categories.personalization ? 'granted' : 'denied', analytics_storage: cc.categories.analytics ? 'granted' : 'denied' });
}
} catch (e) { }`;

// ----------------------------------------------------------------------------
// <head> block
// ----------------------------------------------------------------------------
export function buildHead(p) {
  const url = pageUrl(p.slug);
  const img = `${SITE.origin}/og-${p.slug}.png`;
  const jsonld = JSON.stringify(buildGraph(p), null, 2);
  const L = [];
  L.push(`<!-- ${'='.repeat(60)} -->`);
  L.push(`<!-- AEO:START — bloco gerado por scripts/seo/build-aeo.mjs (NÃO editar à mão) -->`);
  // GA4
  L.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}"></script>`);
  // `consentNoGtag`: a página não tem o script consent-default-inline próprio (teto de scripts
  // inline no head, ver perf-budget). O padrão negado vai junto do gtag, antes do config.
  const gtagInicio = 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}';
  const gtagConfig = `gtag('js',new Date());gtag('config','${SITE.ga4}');`;
  if (p.consentNoGtag) {
    L.push('<!-- consent-default-inline (junto do gtag para não passar do teto de scripts inline no head; ver perf-budget) -->');
    L.push(`<script>${gtagInicio}\n${CONSENT_DEFAULT}\n${gtagConfig}</script>`);
  } else {
    L.push(`<script>${gtagInicio}${gtagConfig}</script>`);
  }
  // Identidade / indexação
  L.push(`<meta name="author" content="${esc(SITE.name)}" />`);
  L.push(`<meta name="theme-color" content="${p.themeColor || '#0d1117'}" />`);
  if (p.keywords?.length) L.push(`<meta name="keywords" content="${esc(p.keywords.join(', '))}" />`);
  L.push(`<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`);
  L.push(`<link rel="canonical" href="${url}" />`);
  if (p.hasMd) L.push(`<link rel="alternate" type="text/markdown" href="${SITE.origin}/${p.slug}.md" title="${esc(p.title)} — Markdown para IA" />`);
  // Open Graph
  L.push(`<meta property="og:type" content="${p.ogType || 'article'}" />`);
  L.push(`<meta property="og:site_name" content="${esc(SITE.name)}" />`);
  L.push(`<meta property="og:locale" content="${SITE.locale}" />`);
  L.push(`<meta property="og:title" content="${esc(p.ogTitle || p.title)}" />`);
  L.push(`<meta property="og:description" content="${esc(p.ogDescription || p.description)}" />`);
  L.push(`<meta property="og:url" content="${url}" />`);
  L.push(`<meta property="og:image" content="${img}" />`);
  L.push(`<meta property="og:image:width" content="1200" />`);
  L.push(`<meta property="og:image:height" content="630" />`);
  L.push(`<meta property="og:image:alt" content="${esc(p.ogImageAlt || p.title)}" />`);
  if ((p.ogType || 'article') === 'article') {
    L.push(`<meta property="article:published_time" content="${p.datePublished}T08:00:00-03:00" />`);
    L.push(`<meta property="article:modified_time" content="${p.dateModified}T10:00:00-03:00" />`);
    L.push(`<meta property="article:author" content="${esc(SITE.name)}" />`);
    if (p.section) L.push(`<meta property="article:section" content="${esc(p.section)}" />`);
    for (const t of p.tags || []) L.push(`<meta property="article:tag" content="${esc(t)}" />`);
  }
  // Twitter
  L.push(`<meta name="twitter:card" content="summary_large_image" />`);
  L.push(`<meta name="twitter:title" content="${esc(p.twTitle || p.ogTitle || p.title)}" />`);
  L.push(`<meta name="twitter:description" content="${esc(p.twDescription || p.ogDescription || p.description)}" />`);
  L.push(`<meta name="twitter:image" content="${img}" />`);
  L.push(`<meta name="twitter:creator" content="${SITE.twitter}" />`);
  L.push(`<meta name="twitter:site" content="${SITE.twitter}" />`);
  // CSS dos blocos visíveis (quando houver)
  // `aeoCss: false` para páginas que já estilizam o bloco .aeo na própria folha
  // (evita um recurso bloqueante a mais no caminho crítico). Omitir mantém o
  // comportamento padrão de todas as outras páginas.
  if ((p.tldr || p.faq) && p.aeoCss !== false) L.push(`<link rel="stylesheet" href="/aeo.css" />`);
  // JSON-LD
  L.push(`<script type="application/ld+json">\n${jsonld}\n</script>`);
  L.push(`<!-- AEO:END -->`);
  return L.join('\n');
}

// ----------------------------------------------------------------------------
// Bloco visível (Em síntese + FAQ)
// ----------------------------------------------------------------------------
export function buildBody(p) {
  if (!p.tldr && !p.faq) return '';
  const out = [];
  out.push(`<!-- AEO-BODY:START — gerado por scripts/seo/build-aeo.mjs -->`);
  out.push(`<section class="aeo" aria-label="Resumo e perguntas frequentes">`);
  if (p.tldr) {
    const t = p.tldr;
    // A camada editorial (scripts/gen-editorial.mjs) oferece um atalho para a
    // síntese; o alvo só existe nas páginas que têm essa camada, para não
    // alterar o HTML — e o espelho /en/ — de todas as outras.
    const anchor = EDITORIAL[p.slug]?.summary ? ' id="em-sintese"' : '';
    out.push(`  <div class="aeo-tldr"${anchor}>`);
    out.push(`    <p class="aeo-eyebrow">Em síntese</p>`);
    out.push(`    <h2 class="aeo-tldr__title">${rich(t.heading)}</h2>`);
    out.push(`    <p class="aeo-tldr__lede">${rich(t.lede)}</p>`);
    if (t.points?.length) {
      out.push(`    <ul class="aeo-tldr__points">`);
      for (const pt of t.points) out.push(`      <li>${rich(pt)}</li>`);
      out.push(`    </ul>`);
    }
    if (t.foot) out.push(`    <p class="aeo-tldr__foot">${rich(t.foot)}</p>`);
    out.push(`  </div>`);
  }
  if (p.faq?.length) {
    out.push(`  <div class="aeo-faq">`);
    out.push(`    <p class="aeo-eyebrow">Perguntas frequentes</p>`);
    out.push(`    <h2 class="aeo-faq__title">Perguntas frequentes</h2>`);
    p.faq.forEach((f, i) => {
      out.push(`    <details class="aeo-faq__item"${i === 0 ? ' open' : ''}>`);
      out.push(`      <summary class="aeo-faq__q">${esc(f.q)}</summary>`);
      out.push(`      <div class="aeo-faq__a"><p>${rich(f.a)}</p></div>`);
      out.push(`    </details>`);
    });
    out.push(`  </div>`);
  }
  out.push(`</section>`);
  out.push(`<!-- AEO-BODY:END -->`);
  return out.join('\n');
}

// ----------------------------------------------------------------------------
// Companion Markdown
// ----------------------------------------------------------------------------
export function buildMd(p) {
  const url = pageUrl(p.slug);
  const L = [];
  L.push(`# ${p.title}`);
  L.push('');
  L.push(`> Versão Markdown (GEO/AEO) de <${url}>. Autor: **${SITE.name}** · ${SITE.lang} · ` +
    `Publicado: ${p.datePublished} · Atualizado: ${p.dateModified}.`);
  L.push('');
  if (p.tldr) {
    L.push('## Em síntese');
    L.push('');
    L.push(p.tldr.lede);
    L.push('');
    for (const pt of p.tldr.points || []) L.push(`- ${pt}`);
    L.push('');
  }
  if (p.mdSections?.length) {
    for (const s of p.mdSections) {
      L.push(`## ${s.h}`);
      L.push('');
      L.push(s.body);
      L.push('');
    }
  }
  // A página inteira em Markdown, derivada do <main> (nunca digitada): ver html-to-md.mjs.
  if (p.mdFromMain) {
    const page = fs.readFileSync(path.join(SRC_DIR, `${p.slug}.html`), 'utf8');
    L.push('## Conteúdo completo da página');
    L.push('');
    // Dois níveis abaixo de "## Conteúdo completo": h1 → ###, h2 → ####.
    L.push(mainToMarkdown(page).replace(/^(#{1,4}) /gm, '##$1 '));
    L.push('');
  }
  if (p.faq?.length) {
    L.push('## Perguntas frequentes');
    L.push('');
    for (const f of p.faq) { L.push(`**${f.q}**`); L.push(''); L.push(f.a); L.push(''); }
  }
  if (p.terms?.length) {
    L.push('## Glossário');
    L.push('');
    for (const t of p.terms) L.push(`- **${t.name}** — ${t.def}`);
    L.push('');
  }
  L.push(`*© 2026 ${SITE.name}. Conteúdo citável com atribuição (fair use educacional).*`);
  L.push('');
  return L.join('\n');
}
