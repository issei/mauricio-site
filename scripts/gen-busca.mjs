#!/usr/bin/env node
/*
 * Índice da busca do site — docs/specs/arquitetura-informacao/SDD-catalogo-videos-e-busca.md §4.
 *
 * Dado entra, arquivo sai (mesmo modelo dos outros geradores):
 *   content/videos/*.md, content/temas.yml e specs/ecosystem.nav.yaml
 *     → public/busca/pt.json   índice do site em português
 *     → public/busca/en.json   índice do /en/, lido do <title> e da meta description dos espelhos
 *     → src/busca.html         página /busca (noindex, sem gêmeo /en/)
 *
 * Itens: { t título, u URL, k video|pagina|assunto, a [temas], d resumo (até 200), p 1 se vídeo com artigo,
 *          dt data (só vídeo), en 0 se o item do índice EN não tem tradução,
 *          s [títulos de seção, termos de glossário e palavras-chave da própria página] }.
 * O campo `s` (evolução v2.0, BUS-01) sai do HTML publicado, em PT e em EN. Título que se repete em
 * várias páginas ("Referências", "Transcrição") é moldura, não assunto, e fica de fora.
 * Ficha (noindex) entra: é catálogo e a pessoa quer achá-la. Rascunho entra como ficha (o texto do
 * rascunho nunca entra). Vídeo removido não entra (RF-BU-13).
 *
 * Uso: node scripts/gen-busca.mjs [--check]
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { loadContent, pagina } from './gen-videos.mjs';
import { loadEcossistema } from './catalogo/dados.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DESC_MAX = 200;

const isoDate = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10));
const limpa = (texto, max = DESC_MAX) => {
  const s = String(texto ?? '').replace(/https?:\/\/\S+/g, '').replace(/#\S+/g, '').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
  return s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
};
const rotaPagina = (file) => (file === 'index.html' ? '/' : file.startsWith('/') ? file.replace(/\.html$/, '') : `/${file}`);

const dec = (s) => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** <title> e meta description de um HTML, sem o sufixo " | Maurício Yokoyama Issei". */
export function tituloEDescricao(html) {
  const t = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  const d = /<meta\s+name="description"\s+content="([^"]*)"/.exec(html)?.[1] ?? '';
  return { t: dec(t).replace(/\s*\|\s*Maurício Yokoyama Issei\s*$/, ''), d: dec(d) };
}

const semTags = (h) => dec(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const chave = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const REPETIDO = 3; // título de seção presente em 3 páginas ou mais é moldura
const TERMO_MAX = 90;
const NUMERACAO = /^(?:\d{1,2}(?:\.\d+)*[.·)]?\s*[·—-]?\s*|⚠\s*)(?=\p{Lu})/u; // "6.1 Discoverability" → "Discoverability"

/** Títulos de seção, termos de lista de definição e palavras-chave de um HTML, ainda sem filtro. */
export function partes(html) {
  // Só o conteúdo: cabeçalho, rodapé, diálogos e a continuação para outras páginas ficam de fora.
  const corpo = (/<main[\s\S]*<\/main>/.exec(html)?.[0] ?? '')
    .replace(/<!-- CONTINUACAO:START[\s\S]*?CONTINUACAO:END -->/g, '')
    .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/g, '');
  const textos = (re) => [...corpo.matchAll(re)].map((m) => semTags(m.at(-1)).replace(NUMERACAO, '')).filter((t) => t.length > 2 && t.length <= TERMO_MAX);
  const meta = dec(/<meta name="keywords" content="([^"]*)"/.exec(html)?.[1] ?? '');
  return {
    titulos: textos(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/g),
    termos: textos(/<dt\b[^>]*>([\s\S]*?)<\/dt>/g),
    chaves: meta.split(',').map((t) => t.trim()).filter(Boolean),
  };
}

const unicos = (lista, fora = new Set()) => {
  const vistos = new Set(fora);
  return lista.filter((t) => { const c = chave(t); if (vistos.has(c)) return false; vistos.add(c); return true; });
};

/** Preenche `s` em cada item que tem `_p` (as partes do HTML) e remove a moldura. */
function preencheSecoes(itens) {
  const emPaginas = new Map(); // em quantas páginas o título ou o termo aparece
  for (const { _p } of itens) {
    for (const c of new Set([...(_p?.titulos ?? []), ...(_p?.termos ?? [])].map(chave))) emPaginas.set(c, (emPaginas.get(c) ?? 0) + 1);
  }
  const comum = (t) => emPaginas.get(chave(t)) >= REPETIDO;
  for (const it of itens) {
    const { _p, _h = [] } = it;
    delete it._p; delete it._h;
    const naPagina = (_p?.termos ?? []).map(chave);
    const s = unicos([
      ...(_p?.titulos ?? []).filter((t) => !comum(t)),
      ...(_p?.termos ?? []).filter((t) => !comum(t) && naPagina.filter((c) => c === chave(t)).length === 1), // rótulo de ficha ("Problema", "Critério") se repete na página; termo de glossário não
      ...(_p?.chaves ?? []), ..._h,
    ], new Set([chave(it.t)]));
    if (s.length) it.s = s;
  }
  return itens;
}

const hashtags = (texto) => [...String(texto ?? '').matchAll(/(?:^|\s)#([\p{L}\p{N}_]{3,})/gu)].map((m) => m[1]);
// Siglas da descrição (WCAG, MCP, RAG): a descrição do índice é cortada em 200 caracteres e perderia várias.
const siglas = (texto) => [...String(texto ?? '').replace(/https?:\/\/\S+/g, '').matchAll(/(?<![\p{L}\p{N}])[A-Z][A-Z0-9]{2,5}(?![\p{L}\p{N}])/gu)].map((m) => m[0]);

const ordem = (a, b) => a.k.localeCompare(b.k) || a.u.localeCompare(b.u);

/** Itens do índice PT. `lerPt` e `lerEn` recebem a rota relativa e devolvem o HTML ou null (`lerEn`: índice EN). */
export function montaIndice({ videos, temas }, eco, { lerPt = () => null, lerEn = null } = {}) {
  const vivos = videos.filter((v) => v.status !== 'removido');
  const usados = Object.keys(temas).filter((t) => vivos.some((v) => v.temas?.includes(t)));
  const itens = [];

  for (const v of vivos) {
    if (v.pagina) continue; // o vídeo vive numa página do site, que já entra no índice pelo catálogo
    const publicado = v.status === 'publicado';
    const item = {
      t: v.youtube.titulo, u: `/videos/${v.slug}`, k: 'video', a: v.temas ?? [],
      d: limpa(publicado && v.resumo ? v.resumo : v.youtube.descricao), dt: isoDate(v.youtube.publicado_em),
      ...(publicado && { p: 1 }),
    };
    let fonte = publicado ? lerPt(`videos/${v.slug}.html`) : null;
    if (lerEn) {
      const html = publicado ? lerEn(`videos/${v.slug}.html`) : null;
      if (html) { const x = tituloEDescricao(html); item.t = x.t || item.t; item.d = limpa(x.d) || item.d; fonte = html; } else item.en = 0;
    }
    if (fonte) item._p = partes(fonte);
    item._h = [...hashtags(v.youtube.descricao), ...siglas(v.youtube.descricao)];
    itens.push(item);
  }

  for (const t of usados) {
    const item = { t: temas[t].nome, u: `/temas/${t}`, k: 'assunto', a: [t], d: limpa(temas[t].resumo) };
    if (lerEn) {
      const html = lerEn(`temas/${t}.html`);
      if (html) { const x = tituloEDescricao(html); item.t = x.t.replace(/ — .*$/, '') || item.t; item.d = limpa(x.d) || item.d; } else item.en = 0;
    }
    itens.push(item);
  }

  const paginas = [
    ...eco.entradas.filter((e) => e.descricao).map((e) => ({ file: e.file, t: e.titulo ?? e.label, d: e.descricao, a: [] })),
    ...Object.values(eco.nodes).map((n) => ({ file: n.file, t: n.title, d: n.descricao || n.blurb, a: n.temas ?? [] })),
  ];
  const vistas = new Set();
  for (const p of paginas) {
    const u = rotaPagina(p.file);
    if (vistas.has(u)) continue;
    vistas.add(u);
    const item = { t: p.t, u, k: 'pagina', a: p.a, d: limpa(p.d) };
    let fonte = lerPt(p.file.replace(/^\//, ''));
    if (lerEn) {
      const rel = p.file.startsWith('/') ? null : p.file;
      const html = rel ? lerEn(rel) : null;
      if (html) { const x = tituloEDescricao(html); item.t = x.t || item.t; item.d = limpa(x.d) || item.d; item.u = u === '/' ? '/en/' : `/en${u}`; fonte = html; } else item.en = 0;
    }
    // Página de entrada (carreira, vídeos) é índice de outras: os títulos dela não são assunto próprio.
    if (fonte && p.a.length) item._p = partes(fonte);
    itens.push(item);
  }

  const nomes = Object.fromEntries(usados.map((t) => [t, temas[t].nome]));
  return { v: 1, temas: nomes, itens: preencheSecoes(itens.sort(ordem)) };
}

export function paginaBusca() {
  const corpo = `<h1>Buscar no site</h1>
<p class="meta">Vídeos, artigos, páginas e assuntos. A busca roda no seu navegador: o que você digita não sai do aparelho.</p>
<div id="busca-pagina"></div>
<noscript><p>A busca precisa de JavaScript. Sem ele, use o catálogo:</p>
<ul><li><a href="/catalogo.html#temas">Temas</a></li><li><a href="/catalogo.html#lista">Lista completa</a></li><li><a href="/videos">Vídeos</a></li></ul></noscript>`;
  return pagina({
    titulo: 'Buscar no site',
    descricao: 'Busca de vídeos, artigos, páginas e assuntos do site.',
    rota: '/busca', robots: 'noindex, follow',
    jsonld: { '@context': 'https://schema.org', '@type': 'SearchResultsPage', name: 'Buscar no site', url: 'https://mauricio.issei.com.br/busca', inLanguage: 'pt-BR' },
    corpo,
    // Script clássico com import(): o Vite não segue import de /public e a busca é arquivo estático (public/js/busca.js).
    script: `<script>import('/js/busca.js').then(function (m) { m.iniciaPagina(document.getElementById('busca-pagina')); });</script>\n`,
  });
}

/** Mapa { caminho relativo: texto } do que o gerador é dono. */
export function build({ root = ROOT } = {}) {
  const content = loadContent(join(root, 'content'));
  const { eco } = loadEcossistema();
  const lerEn = (rel) => {
    const p = join(root, 'src/en', rel);
    return existsSync(p) ? readFileSync(p, 'utf8') : null;
  };
  const lerPt = (rel) => {
    const p = join(root, 'src', rel);
    return existsSync(p) ? readFileSync(p, 'utf8') : null;
  };
  const json = (o) => `${JSON.stringify(o)}\n`;
  return {
    'public/busca/pt.json': json(montaIndice(content, eco, { lerPt })),
    'public/busca/en.json': json(montaIndice(content, eco, { lerPt, lerEn })),
    'src/busca.html': paginaBusca(),
  };
}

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
    if (fora.length) { console.error(`✗ [busca] fora de sincronia: ${fora.join(', ')}\n  rode: node scripts/gen-busca.mjs`); process.exit(1); }
    console.log('✓ [busca] índice e página em dia');
  } else {
    const n = JSON.parse(saida['public/busca/pt.json']).itens.length;
    console.log(`✓ [busca] ${n} itens no índice PT`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
