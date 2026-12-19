/**
 * Vídeo complementar não vira VideoObject (Search Console, 2026-11-22).
 *
 * O Google só indexa vídeo em "página de exibição": página cujo objetivo
 * principal é mostrar um único vídeo. Nas páginas de pages.mjs o vídeo
 * complementa o texto, e o VideoObject delas gerava o problema "O vídeo não
 * está em uma página de exibição". A página de exibição é a ficha
 * /videos/<slug> (scripts/gen-videos.mjs), que mantém o VideoObject.
 *
 * Exceção (pedido do Issei, 19/12/2026): quando content/videos/<id>.md tem
 * `pagina: /<slug>`, a ficha não é gerada e a página do artigo passa a ser a
 * única página do vídeo no site. Só nesse caso a página pode declarar o
 * VideoObject desse vídeo (via extraGraph).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { buildGraph } from '../scripts/seo/lib.mjs';
import { PAGES } from '../scripts/seo/pages.mjs';

// Slugs que substituem a ficha de um vídeo (campo `pagina:` da coleta).
const dir = new URL('../content/videos/', import.meta.url);
const substituemFicha = new Set(
  readdirSync(dir).filter((f) => f.endsWith('.md'))
    .map((f) => readFileSync(new URL(f, dir), 'utf8').match(/^pagina:\s*\/(\S+)\s*$/m)?.[1])
    .filter(Boolean),
);

const tipos = (g) => g['@graph'].map((n) => n['@type']).flat();

test('página com vídeo complementar não declara VideoObject', () => {
  const comVideo = PAGES.filter((p) => p.video && !substituemFicha.has(p.slug));
  assert.ok(comVideo.length > 0, 'esperava páginas com vídeo em pages.mjs');
  for (const p of comVideo) assert.ok(!tipos(buildGraph(p)).includes('VideoObject'), p.slug);
});

test('HTML publicado das páginas de pages.mjs não declara VideoObject', () => {
  for (const p of PAGES.filter((x) => x.video && !substituemFicha.has(x.slug)).concat([{ slug: 'engenharia-confianca' }])) {
    const html = readFileSync(new URL(`../src/${p.slug}.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(html, /"@type":\s*"VideoObject"/, p.slug);
  }
});

test('página que substitui a ficha declara um só VideoObject, o do seu vídeo', () => {
  assert.ok(substituemFicha.has('rattle-verificacao-formal'));
  const p = PAGES.find((x) => x.slug === 'rattle-verificacao-formal');
  const videos = buildGraph(p)['@graph'].filter((n) => n['@type'] === 'VideoObject');
  assert.equal(videos.length, 1);
  assert.match(videos[0].embedUrl, /SX_bgp6Dpxw$/);
});
