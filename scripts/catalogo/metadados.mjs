/*
 * Data, tempo de leitura e lista de recentes — evolução v2.0, NAV-03, NAV-04 e §8.2 (CA-11).
 *
 * Nada é digitado: a data vem da fonte de cada item e o tempo vem do texto.
 *   página  data = datePublished de scripts/seo/pages.mjs; na página que não está lá, o JSON-LD do
 *           <head>. Ler a fonte, e não a cópia, evita um ciclo: o build-aeo.mjs, que escreve o
 *           JSON-LD, roda depois dos geradores que usam a data
 *   vídeo   data do vídeo = youtube.publicado_em; data do artigo = revisado_em
 * São as mesmas datas e o mesmo desempate do feed RSS (docs/specs/feed-rss/SDD-feed.md, D2 e D3).
 * Data ausente fica ausente. O arquivo no disco nunca serve de data.
 *
 * O tempo é a estimativa de scripts/gen-editorial.mjs (200 palavras por minuto), a mesma que a
 * página mostra em "Profundidade". Limite conhecido: código, simulador e mídia não entram na conta.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT, cardTitle } from './dados.mjs';
import { PAGES } from '../seo/pages.mjs';
import { measure, countWords, minutes } from '../gen-editorial.mjs';

/** Formatos em que o texto não é a experiência: sem estimativa, em vez de um número enganoso. */
export const SEM_TEMPO = new Set(['Simulador', 'Narrativa pessoal']);

const iso = (d) => {
  const s = d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
};

/** datePublished do WebPage (ou do objeto raiz) no JSON-LD; null se não houver data válida. */
export function dataNoJsonLd(html) {
  for (const [, bloco] of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    let obj;
    try { obj = JSON.parse(bloco); } catch { continue; }
    const wp = Array.isArray(obj['@graph']) && obj['@graph'].find((n) => [n['@type']].flat().includes('WebPage'));
    const data = iso((wp && wp.datePublished) || obj.datePublished);
    if (data) return data;
  }
  return null;
}

const NA_FONTE = new Map(PAGES.map((p) => [p.slug, iso(p.datePublished)]));

/** { data, minutos } de um nó do YAML. `html` é injetável nos testes. */
export function metaDoNo(n, html) {
  const p = join(ROOT, 'src', n.file);
  const texto = html ?? (existsSync(p) ? readFileSync(p, 'utf8') : '');
  const data = NA_FONTE.get(n.file.replace(/\.html$/, '')) ?? dataNoJsonLd(texto);
  return { data, minutos: texto && !SEM_TEMPO.has(n.kind) ? measure(texto, {}).total : null };
}

/** { data, minutos } do artigo de um vídeo; { data } do vídeo sem artigo próprio. */
export function metaDoVideo(v) {
  if (v.status !== 'publicado') return { data: iso(v.youtube?.publicado_em), minutos: null };
  return { data: iso(v.revisado_em), minutos: minutes(countWords(v.body ?? '')) };
}

/** "2026-12-19" → "19/12/2026". */
export const dataCurta = (d) => d.split('-').reverse().join('/');

/**
 * As unidades editoriais mais recentes: páginas com cartão e vídeos com artigo, da mais nova para
 * a mais antiga; no empate, pela rota. Vídeo sem artigo não entra. Vídeo que vive em uma página
 * do site (`pagina`) já está representado por ela (NAV-10).
 * Item: { rota, titulo, formato, data, minutos, video }.
 */
export function recentes({ eco, videos }, quantas = Infinity) {
  const dosPilares = new Set((eco.pillars ?? []).flatMap((p) => p.nodes ?? []));
  const paginas = Object.entries(eco.nodes)
    .filter(([s, n]) => dosPilares.has(s) && n.catalogo !== false)
    .map(([, n]) => ({ rota: `/${n.file.replace(/\.html$/, '')}`, titulo: cardTitle(n), formato: n.kind, video: false, ...metaDoNo(n) }));
  const artigos = videos
    .filter((v) => v.status === 'publicado')
    .map((v) => ({ rota: `/videos/${v.slug}`, titulo: v.youtube.titulo, formato: 'Vídeo com artigo', video: true, ...metaDoVideo(v) }));
  return [...paginas, ...artigos]
    .filter((x) => x.data)
    .sort((a, b) => b.data.localeCompare(a.data) || a.rota.localeCompare(b.rota))
    .slice(0, quantas);
}

/**
 * As trilhas do YAML, com título, formato e tempo de cada página (evolução v2.0, §7.2).
 * O total soma só as páginas com estimativa.
 */
export const trilhas = (eco) => (eco.trilhas ?? []).map((t) => {
  const itens = t.itens.map((slug) => {
    const n = eco.nodes[slug];
    return { slug, file: n.file, titulo: cardTitle(n), kind: n.kind, minutos: metaDoNo(n).minutos };
  });
  return { ...t, itens, minutos: itens.reduce((s, i) => s + (i.minutos ?? 0), 0) };
});

/** 112 → "1 h 52 min"; 47 → "47 min" */
export const horas = (min) => [Math.floor(min / 60) && `${Math.floor(min / 60)} h`, min % 60 && `${min % 60} min`].filter(Boolean).join(' ') || '0 min';
