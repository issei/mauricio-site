#!/usr/bin/env node
/*
 * Gerador do feed RSS 2.0 do site — docs/specs/feed-rss/SDD-feed.md.
 *
 * Dado entra, arquivo sai:
 *   content/videos/*.md, content/temas.yml, specs/ecosystem.nav.yaml, src/*.html, src/en/*.html
 *     → public/feed.xml   feed PT
 *     → public/en/feed.xml feed EN (itens com espelho; lê tituloEDescricao dos espelhos)
 *
 * Uso: node scripts/gen-feed.mjs [--check]
 *
 * RF-FD-01..35 (SDD-feed.md §4, §5, §6, §7, §8)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { loadContent, dataPt } from './gen-videos.mjs';
import { loadEcossistema, publicUrl, NATUREZAS } from './catalogo/dados.mjs';
import { tituloEDescricao } from './gen-busca.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://mauricio.issei.com.br';
const FEED_CHANNEL_TITLE = 'Maurício Yokoyama Issei';
const FEED_DESC_PT = 'Artigos, vídeos e páginas do site de Maurício Yokoyama Issei — engenharia de software, agentes de IA e aprendizagem.';
const FEED_DESC_EN = 'Articles, videos, and pages by Maurício Yokoyama Issei — software engineering, AI agents, and learning.';
const HUB = 'https://pubsubhubbub.appspot.com/';
const MAX_ITEMS = 50;

// ---------------------------------------------------------------------------
// Helpers públicos (usados nos testes)
// ---------------------------------------------------------------------------

const DIAS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MESES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** RF-FD-13: converte data YYYY-MM-DD (ou Date) para RFC 822 com 12:00:00 -0300. */
export function rfcDate(d) {
  const iso = d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10);
  const [ano, mes, dia] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(ano, mes - 1, dia));
  const dow = DIAS[dt.getUTCDay()];
  const diaStr = String(dia).padStart(2, '0');
  const mesStr = MESES_EN[mes - 1];
  return `${dow}, ${diaStr} ${mesStr} ${ano} 12:00:00 -0300`;
}

/** RF-FD-15: escapa &, <, >, ", ' para XML. */
export function xmlEscape(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// ---------------------------------------------------------------------------
// Leitura do datePublished do JSON-LD
// ---------------------------------------------------------------------------

/** RF-FD-10/D3: extrai datePublished do primeiro WebPage em um JSON-LD (top-level ou @graph). */
function extrairDatePublished(html) {
  const blocos = [];
  const re = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) blocos.push(m[1]);

  for (const bloco of blocos) {
    let obj;
    try { obj = JSON.parse(bloco); } catch { continue; }
    if (Array.isArray(obj['@graph'])) {
      const wp = obj['@graph'].find((n) => {
        const t = n['@type'];
        return t === 'WebPage' || (Array.isArray(t) && t.includes('WebPage'));
      });
      if (wp?.datePublished) return String(wp.datePublished).slice(0, 10);
    }
    if (obj.datePublished) return String(obj.datePublished).slice(0, 10);
  }
  return null;
}

/** RF-FD-04: verifica se HTML tem meta robots noindex. */
function temNoindex(html) {
  return /<meta\s[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
}

// ---------------------------------------------------------------------------
// Validação de data (RF-FD-14)
// ---------------------------------------------------------------------------

function validarData(str) {
  if (!str) return false;
  const s = String(str).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

// ---------------------------------------------------------------------------
// montaFeed (função principal testável)
// ---------------------------------------------------------------------------

/**
 * Monta os dois feeds a partir dos dados já carregados.
 *
 * @param {object[]} videos  - array de `loadContent().videos`
 * @param {object}   temas   - mapa de `loadContent().temas`
 * @param {object}   eco     - eco de `loadEcossistema().eco`
 * @param {object}   opts
 * @param {function} [opts.lerSrc]   - (relPath) → HTML string | null (lê src/<relPath>)
 * @param {function} [opts.lerEnHtml] - (relPath) → HTML string | null (lê src/en/<relPath>)
 * @returns {{ pt: string, en: string }}
 */
export function montaFeed(videos, temas, eco, { lerSrc = null, lerEnHtml = null } = {}) {
  const lerSrcSafe = lerSrc ?? (() => null);
  const lerEnSafe = lerEnHtml ?? (() => null);

  // ---- RF-FD-01: vídeos publicados ----
  const videoItems = videos
    .filter((v) => v.status === 'publicado')
    .map((v) => {
      if (!validarData(v.revisado_em)) {
        throw new Error(`gen-feed: vídeo "${v.slug}" sem data válida em revisado_em`);
      }
      const link = `${SITE}/videos/${v.slug}`;
      const descricao = `${v.resumo ?? ''} Vídeo publicado no YouTube em ${dataPt(v.youtube.publicado_em)}.`.trim();
      return {
        link,
        guid: link,
        title: v.youtube.titulo,
        pubDate: v.revisado_em,
        description: descricao,
        categories: (v.temas ?? []).map((t) => temas[t]?.nome ?? t),
        enPath: `videos/${v.slug}.html`,
        linkEn: `${SITE}/en/videos/${v.slug}`,
      };
    });

  // ---- RF-FD-02: nós dos pilares ----
  const pillarSlugs = new Set((eco.pillars ?? []).flatMap((p) => p.nodes ?? []));
  const nodes = eco.nodes ?? {};

  const pageItems = [];
  for (const [slug, node] of Object.entries(nodes)) {
    if (!pillarSlugs.has(slug)) continue;
    if (node.catalogo === false) continue;

    const relPath = node.file;
    if (relPath.startsWith('/')) continue; // entradas absolutas (RF-FD-03)

    const html = lerSrcSafe(relPath);
    if (!html) continue; // página não existe em src/

    // RF-FD-04: noindex
    if (temNoindex(html)) continue;

    // RF-FD-10: data via datePublished do JSON-LD
    const dp = extrairDatePublished(html);
    if (!validarData(dp)) {
      throw new Error(`gen-feed: página "${slug}" sem datePublished válido no JSON-LD`);
    }

    const link = publicUrl(node.file);
    const linkEn = link === `${SITE}/` ? `${SITE}/en/` : `${SITE}/en${link.slice(SITE.length)}`;

    pageItems.push({
      link,
      guid: link,
      title: node.title,
      pubDate: dp,
      description: node.descricao ?? '',
      categories: [...(node.temas ?? []).map((t) => temas[t]?.nome ?? t), NATUREZAS[node.natureza] ?? node.natureza],
      enPath: relPath,
      linkEn,
    });
  }

  // ---- RF-FD-05: ordenar por data desc, empate por link alfa ----
  const todos = [...videoItems, ...pageItems];
  todos.sort((a, b) => {
    const da = a.pubDate.slice(0, 10);
    const db = b.pubDate.slice(0, 10);
    if (da !== db) return db.localeCompare(da);
    return a.link.localeCompare(b.link);
  });

  // ---- RF-FD-06: máximo 50 ----
  const itensPt = todos.slice(0, MAX_ITEMS);

  // ---- feed PT ----
  const lastBuildPt = itensPt.length > 0 ? rfcDate(itensPt[0].pubDate) : rfcDate(new Date().toISOString().slice(0, 10));
  const pt = renderFeed({
    self: `${SITE}/feed.xml`,
    link: `${SITE}/`,
    title: FEED_CHANNEL_TITLE,
    description: FEED_DESC_PT,
    language: 'pt-BR',
    lastBuildDate: lastBuildPt,
    items: itensPt,
    includeCategories: true,
  });

  // ---- RF-FD-16: feed EN (só itens com espelho) ----
  const itensEn = [];
  for (const item of todos) {
    const html = lerEnSafe(item.enPath);
    if (!html) continue; // RF-FD-16: sem espelho = fora do feed EN
    const { t, d } = tituloEDescricao(html);
    itensEn.push({
      link: item.linkEn,
      guid: item.linkEn,
      title: t || item.title,
      pubDate: item.pubDate,
      description: d || item.description,
      categories: [], // RF-FD-18: sem category no feed EN
    });
    if (itensEn.length >= MAX_ITEMS) break;
  }

  const lastBuildEn = itensEn.length > 0 ? rfcDate(itensEn[0].pubDate) : rfcDate(new Date().toISOString().slice(0, 10));
  const en = renderFeed({
    self: `${SITE}/en/feed.xml`,
    link: `${SITE}/en/`,
    title: FEED_CHANNEL_TITLE,
    description: FEED_DESC_EN,
    language: 'en',
    lastBuildDate: lastBuildEn,
    items: itensEn,
    includeCategories: false,
  });

  return { pt, en };
}

// ---------------------------------------------------------------------------
// Render do XML
// ---------------------------------------------------------------------------

function renderFeed({ self, link, title, description, language, lastBuildDate, items, includeCategories }) {
  const linhas = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${xmlEscape(title)}</title>`,
    `    <link>${xmlEscape(link)}</link>`,
    `    <description>${xmlEscape(description)}</description>`,
    `    <language>${language}</language>`,
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link rel="self" type="application/rss+xml" href="${xmlEscape(self)}"/>`,
    `    <atom:link rel="hub" href="${HUB}"/>`,
  ];

  for (const item of items) {
    linhas.push('    <item>');
    linhas.push(`      <title>${xmlEscape(item.title)}</title>`);
    linhas.push(`      <link>${xmlEscape(item.link)}</link>`);
    linhas.push(`      <guid isPermaLink="true">${xmlEscape(item.guid)}</guid>`);
    linhas.push(`      <pubDate>${rfcDate(item.pubDate)}</pubDate>`);
    linhas.push(`      <description>${xmlEscape(item.description)}</description>`);
    if (includeCategories) {
      for (const cat of item.categories ?? []) {
        linhas.push(`      <category>${xmlEscape(cat)}</category>`);
      }
    }
    linhas.push('    </item>');
  }

  linhas.push('  </channel>');
  linhas.push('</rss>');
  return linhas.join('\n') + '\n';
}

// ---------------------------------------------------------------------------
// build: lê disco e devolve mapa { caminho relativo: texto }
// ---------------------------------------------------------------------------

export function build({ root = ROOT } = {}) {
  const { videos, temas } = loadContent(join(root, 'content'));
  const { eco } = loadEcossistema();

  const lerSrc = (rel) => {
    const p = join(root, 'src', rel);
    return existsSync(p) ? readFileSync(p, 'utf8') : null;
  };
  const lerEnHtml = (rel) => {
    const p = join(root, 'src/en', rel);
    return existsSync(p) ? readFileSync(p, 'utf8') : null;
  };

  const { pt, en } = montaFeed(videos, temas, eco, { lerSrc, lerEnHtml });
  return {
    'public/feed.xml': pt,
    'public/en/feed.xml': en,
  };
}

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------

function main() {
  const check = process.argv.includes('--check');
  const saida = build();
  const fora = [];

  for (const [rel, texto] of Object.entries(saida)) {
    const p = join(ROOT, rel);
    const atual = existsSync(p) ? readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : null;
    if (atual === texto) continue;
    if (check) { fora.push(rel); continue; }
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, texto, 'utf8');
  }

  if (check) {
    if (fora.length) {
      console.error(`✗ [feed] fora de sincronia: ${fora.join(', ')}\n  rode: node scripts/gen-feed.mjs`);
      process.exit(1);
    }
    console.log('✓ [feed] feeds em dia');
  } else {
    const n = (saida['public/feed.xml'].match(/<item>/g) || []).length;
    console.log(`✓ [feed] ${n} itens no feed PT`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
