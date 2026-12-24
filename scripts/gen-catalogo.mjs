#!/usr/bin/env node
/*
 * Catálogo gerado — escreve, a partir de specs/ecosystem.nav.yaml:
 *   1. src/catalogo.html, entre <!-- CATALOGO:START --> e <!-- CATALOGO:END -->
 *      (recentes, trilhas, os 10 temas, projetos, a lista completa e "Carreira e vídeos");
 *   2. public/catalogo.md (gêmeo Markdown, via buildMd de scripts/seo/lib.mjs).
 *
 * Spec: docs/specs/arquitetura-informacao/SDD-F1-F1b.md (Parte 1, RF-F1-12 a RF-F1-18; Parte 8,
 * RF-F8-03 a RF-F8-05: os temas no lugar dos pilares).
 * Composição compacta: evolução v2.0, NAV-01 e §7.1 (docs/specs/evolucao-v2/ESPECIFICACAO.md).
 * O que fica fora dos marcadores (head, hero, busca, "Comece por aqui", rodapé) continua
 * escrito à mão (RF-F1-13). Os marcadores nunca são consumidos.
 *
 * Uso: node scripts/gen-catalogo.mjs [--check]
 *   --check  não grava; sai ≠ 0 se algum arquivo divergir da fonte.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  loadEcossistema, validar, ROOT, SITE, NATUREZAS, cardTitle, hrefOf, publicUrl, temasDoSite,
} from './catalogo/dados.mjs';
import { metaDoNo, recentes, trilhas, horas, dataCurta } from './catalogo/metadados.mjs';
import { loadContent, artigosDoYaml, acervoDoTema, resumoDoAcervo } from './gen-videos.mjs';
import { PAGES } from './seo/pages.mjs';
import { buildMd } from './seo/lib.mjs';
import { build as buildFeed } from './gen-feed.mjs';

const START = '<!-- CATALOGO:START -->';
const END = '<!-- CATALOGO:END -->';
const CATALOGO = join(ROOT, 'src/catalogo.html');
const MD = join(ROOT, 'public/catalogo.md');

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const I = (n) => ' '.repeat(n);

const LINK = 'ct-link';

/** "Publicado em 19/12/2026 · leitura estimada: 27 min"; o que não se conhece fica de fora (NAV-03). */
function publicacao({ data, minutos }) {
  return [
    data && `Publicado em <time datetime="${data}">${dataCurta(data)}</time>`,
    minutos && `leitura estimada: ${minutos} min`,
  ].filter(Boolean).join(' · ');
}

/** Um item de lista: link, linhas de meta (HTML já escapado) e descrição. */
function item({ href, titulo, metas = [], descricao }, n = 20) {
  const linhas = metas.filter(Boolean).map((m) => `<span class="ct-meta">${m}</span>`).join('');
  return `${I(n)}<li class="ct-item"><a href="${esc(href)}" class="${LINK}">${esc(titulo)}</a>${linhas}${descricao ? `<span class="ct-desc">${esc(descricao)}</span>` : ''}</li>`;
}

/**
 * Um nó na lista completa: formato, natureza, outros temas, selo, data, tempo e descrição
 * (RF-F8-04). O nó já está no grupo do seu tema principal; a linha cita só os outros.
 */
function itemNo(eco, temas, n, temaDoGrupo) {
  const outros = (n.temas ?? []).filter((t) => t !== temaDoGrupo).map((t) => temas[t].nome);
  return item({
    href: hrefOf(eco, n.file),
    titulo: cardTitle(n),
    metas: [
      [n.kind, `Natureza: ${NATUREZAS[n.natureza]}`, outros.length && `Também em: ${outros.join(', ')}`, n.selo?.texto].filter(Boolean).map(esc)
        .concat(publicacao(metaDoNo(n)) || []).join(' · '),
    ],
    descricao: n.descricao,
  });
}

function secao({ id, titulo, resumo, corpo }) {
  return [
    `${I(12)}<section id="${id}" class="ct-secao anchor-target" aria-labelledby="${id}-title">`,
    `${I(16)}<h2 id="${id}-title" class="ct-h2">${esc(titulo)}</h2>`,
    ...(resumo ? [`${I(16)}<p class="ct-resumo">${esc(resumo)}</p>`] : []),
    ...corpo,
    `${I(12)}</section>`, '',
  ].join('\n');
}

/** Ordem dos projetos: a mesma da home (SDD-nova-home §13.5). */
const PROJETOS = ['acessibilidade', 'case-agents', 'agent-ready', 'boutique-empresarial-showcase'];
const RECENTES_NO_CATALOGO = 5;

/** NAV-04: os recentes do catálogo, da mesma função da home. */
const novidades = (eco, videos) => recentes({ eco, videos }, RECENTES_NO_CATALOGO);
const videosDoSite = () => loadContent(join(ROOT, 'content')).videos;

/** O bloco entre os marcadores do catálogo (sem os marcadores). */
export function renderCatalogo({ eco, temas }) {
  const videos = videosDoSite();
  const artigos = artigosDoYaml();
  const grupos = temasDoSite({ eco, temas });
  const L = [`${I(12)}<!-- Gerado por scripts/gen-catalogo.mjs a partir de specs/ecosystem.nav.yaml. Não edite à mão. -->`];

  L.push(secao({
    id: 'recentes', titulo: 'Recentes',
    corpo: [`${I(16)}<ul class="ct-lista">`,
      ...novidades(eco, videos).map((r) => item({
        href: r.video ? r.rota : `.${r.rota}.html`, titulo: r.titulo, metas: [[esc(r.formato), `<time datetime="${r.data}">${dataCurta(r.data)}</time>`, r.minutos && `${r.minutos} min de leitura`].filter(Boolean).join(' · ')],
      })), `${I(16)}</ul>`],
  }));

  // Percursos curados (evolução v2.0, §7.2). <details> abre sem JavaScript.
  L.push(secao({
    id: 'trilhas', titulo: 'Trilhas',
    resumo: 'Percursos de leitura, na ordem sugerida.',
    corpo: [`${I(16)}<div class="ct-trilhas">`,
      ...trilhas(eco).map((t) => [
        `${I(20)}<details class="ct-trilha" id="trilha-${t.id}">`,
        `${I(24)}<summary><span class="ct-forte">${esc(t.titulo)}</span><span class="ct-meta">${t.itens.length} páginas · leitura estimada: ${horas(t.minutos)}</span></summary>`,
        `${I(24)}<ol>`,
        ...t.itens.map((n) => item({
          href: hrefOf(eco, n.file), titulo: n.titulo, metas: [[esc(n.kind), n.minutos && `${n.minutos} min`].filter(Boolean).join(' · ')],
        }, 28)),
        `${I(24)}</ol>`,
        `${I(20)}</details>`,
      ].join('\n')),
      `${I(16)}</div>`],
  }));

  // RF-F8-05: os 10 temas. A contagem vem da mesma função da página do tema (CA-09).
  L.push(secao({
    id: 'temas', titulo: 'Temas',
    corpo: [`${I(16)}<ul class="ct-temas">`,
      ...grupos.map((t) => `${I(20)}<li id="tema-${t.id}" class="ct-tema anchor-target"><h3><a href="/temas/${t.id}" class="${LINK}">${esc(t.nome)}</a></h3><p class="ct-desc">${esc(t.resumo)}</p><p class="ct-meta">${resumoDoAcervo(acervoDoTema(t.id, videos, artigos))}</p></li>`),
      `${I(16)}</ul>`],
  }));

  // RF-DH-02 (SDD-destinos-da-home): âncora #projetos, destino do CTA "Conheça meus projetos" da home.
  // Os nós vêm do YAML (natureza: experiencia), na ordem da home.
  const projetos = PROJETOS.map((id) => eco.nodes[id]).filter((n) => n?.natureza === 'experiencia');
  L.push(secao({
    id: 'projetos', titulo: 'Projetos',
    corpo: [`${I(16)}<ul class="ct-lista">`,
      ...projetos.map((n) => item({ href: hrefOf(eco, n.file), titulo: cardTitle(n), descricao: n.blurb })), `${I(16)}</ul>`],
  }));

  // INV-8: cada página uma só vez, no seu tema principal. Fechada, mas sempre no HTML.
  const total = grupos.reduce((n, t) => n + t.principais.length, 0);
  L.push(secao({
    id: 'lista', titulo: 'Lista completa',
    corpo: [`${I(16)}<details class="ct-completa"><summary>Mostrar as ${total} páginas, por tema principal</summary>`,
      ...grupos.filter((t) => t.principais.length).map((t) => [
        `${I(16)}<section data-tema="${t.id}" aria-labelledby="lista-${t.id}">`,
        `${I(16)}<h3 id="lista-${t.id}">${esc(t.nome)}</h3>`,
        `${I(16)}<ul class="ct-lista">`,
        ...t.principais.map((s) => itemNo(eco, temas, eco.nodes[s], t.id)),
        `${I(16)}</ul></section>`,
      ].join('\n')),
      `${I(16)}</details>`],
  }));

  // RF-F1-15: carreira e vídeos, no fim.
  const ent = Object.fromEntries(eco.entradas.map((e) => [e.id, e]));
  const entrada = (e) => item({ href: hrefOf(eco, e.file), titulo: e.titulo, descricao: e.descricao });
  L.push(secao({
    id: 'trajetoria', titulo: 'Carreira e vídeos',
    corpo: [`${I(16)}<ul class="ct-lista">`, entrada(ent.curriculo),
      ...eco.trajetoria.map((s) => itemNo(eco, temas, eco.nodes[s])), entrada(ent.videos), `${I(16)}</ul>`],
  }));
  // RF-FD-26: link de subscrição do feed RSS.
  L.push(`${I(12)}<p class="ct-feed"><a href="/feed.xml" class="${LINK}">Assinar o feed RSS</a></p>`);
  return `\n${L.join('\n')}\n${I(12)}`;
}

/** public/catalogo.md — buildMd sobre a entrada de pages.mjs, cujas seções vêm do YAML. */
export function renderMd({ eco } = loadEcossistema()) {
  const pagina = PAGES.find((p) => p.slug === 'catalogo');
  const linhas = novidades(eco, videosDoSite()).map((r) => `- [${r.titulo}](${SITE}${r.rota}) — ${[r.formato, `publicado em ${dataCurta(r.data)}`,
    r.minutos && `leitura estimada: ${r.minutos} min`].filter(Boolean).join(' · ')}`);
  const [intro, ...temas] = pagina.mdSections;
  const percursos = trilhas(eco).map((t) => [`**${t.titulo}** (leitura estimada: ${horas(t.minutos)})`, '',
    ...t.itens.map((n, i) => `${i + 1}. [${n.titulo}](${publicUrl(n.file)})`)].join('\n')).join('\n\n');
  return buildMd({ ...pagina, mdSections: [intro, { h: 'Recentes', body: linhas.join('\n') }, { h: 'Trilhas', body: percursos }, ...temas] });
}

/** Conteúdo entre os marcadores, ou null se faltar algum. */
export function extrair(html) {
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a === -1 || b === -1 || b < a) return null;
  return html.slice(a + START.length, b);
}

function main() {
  const check = process.argv.includes('--check');
  const dados = loadEcossistema();
  const erros = validar(dados);
  if (erros.length) {
    console.error(`✗ [catalogo] specs/ecosystem.nav.yaml inválido:\n  ${erros.join('\n  ')}`);
    process.exit(1);
  }

  const html = readFileSync(CATALOGO, 'utf8');
  const atual = extrair(html);
  if (atual === null) {
    console.error(`✗ [catalogo] marcadores ${START} / ${END} ausentes em src/catalogo.html`);
    process.exit(1);
  }
  const alvos = [
    [CATALOGO, html, html.replace(START + atual + END, START + renderCatalogo(dados) + END)],
    [MD, (() => { try { return readFileSync(MD, 'utf8'); } catch { return ''; } })(), renderMd()],
  ];
  const divergentes = alvos.filter(([, antes, depois]) => antes !== depois);
  if (check) {
    if (divergentes.length) {
      console.error(`✗ [catalogo] fora de sincronia com o YAML: ${divergentes.map(([f]) => f.slice(ROOT.length + 1)).join(', ')}` +
        '\n  rode: node scripts/gen-catalogo.mjs');
      process.exit(1);
    }
    console.log('✓ [catalogo] catálogo e catalogo.md em dia');
    return;
  }
  for (const [f, , depois] of divergentes) writeFileSync(f, depois, 'utf8');
  console.log(`✓ [catalogo] ${divergentes.length} arquivo(s) atualizado(s)`);

  // RF-FD-22: regenera o feed após atualizar o catálogo.
  const feedSaida = buildFeed();
  for (const [rel, texto] of Object.entries(feedSaida)) {
    const p = join(ROOT, rel);
    if (!existsSync(p) || readFileSync(p, 'utf8') !== texto) {
      mkdirSync(dirname(p), { recursive: true });
      writeFileSync(p, texto, 'utf8');
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
