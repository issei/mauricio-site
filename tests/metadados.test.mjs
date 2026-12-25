// Data, tempo de leitura e recentes — evolução v2.0, NAV-03, NAV-04, NAV-06 e §8.2 (CA-11).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT, loadEcossistema } from '../scripts/catalogo/dados.mjs';
import { dataNoJsonLd, metaDoNo, metaDoVideo, recentes, SEM_TEMPO } from '../scripts/catalogo/metadados.mjs';
import { semApendices } from '../scripts/gen-editorial.mjs';
import { loadContent } from '../scripts/gen-videos.mjs';
import { sugestoes, paginasF5c } from '../scripts/gen-continuacao.mjs';
import { RECENTES } from '../scripts/home/destaques.mjs';

const { eco } = loadEcossistema();
const { videos } = loadContent(join(ROOT, 'content'));
const ler = (p) => readFileSync(join(ROOT, p), 'utf8');

test('a data do cartão é a do JSON-LD da página, para todos os nós', () => {
  for (const [s, n] of Object.entries(eco.nodes)) {
    const { data } = metaDoNo(n);
    assert.match(data, /^\d{4}-\d{2}-\d{2}$/, s);
    assert.equal(data, dataNoJsonLd(ler(`src/${n.file}`)), s);
  }
});

test('data ausente ou inválida fica ausente, sem invenção', () => {
  assert.equal(dataNoJsonLd('<p>sem dado</p>'), null);
  assert.equal(dataNoJsonLd('<script type="application/ld+json">{"datePublished":"em breve"}</script>'), null);
  assert.equal(metaDoNo({ file: 'nao-existe.html', kind: 'Artigo' }).minutos, null);
});

test('o tempo do cartão é o que a página mostra em "Profundidade"', () => {
  let conferidas = 0;
  for (const [s, n] of Object.entries(eco.nodes)) {
    const m = /<dt>Profundidade<\/dt><dd>[^<]*?~(\d+) min(?: completo)?<\/dd>/.exec(ler(`src/${n.file}`));
    if (!m) continue;
    assert.equal(metaDoNo(n).minutos, Number(m[1]), s);
    conferidas++;
  }
  assert.ok(conferidas >= 10, `só ${conferidas} páginas conferidas`);
});

test('referências, resumo em inglês e transcrição não contam; seção parecida conta', () => {
  const html = '<h2>Referências conceituais da ideia</h2><p>x</p><h2>Texto</h2><p>corpo</p><details><summary><b>Transcrição</b> do áudio</summary>fala</details><h2>Abstract</h2><p>en</p><h2 id="r">9. Referências</h2><p>lista</p><h2>Depois</h2><p>fim</p>';
  const r = semApendices(html);
  assert.match(r, /corpo/); assert.match(r, /fim/);
  assert.doesNotMatch(r, /fala|>en<|lista/);
});

test('simulador e narrativa não ganham estimativa', () => {
  for (const [s, n] of Object.entries(eco.nodes)) if (SEM_TEMPO.has(n.kind)) assert.equal(metaDoNo(n).minutos, null, s);
});

test('recentes: por data, sem repetição, com desempate estável, e só o que tem data', () => {
  const r = recentes({ eco, videos });
  assert.equal(new Set(r.map((x) => x.rota)).size, r.length);
  for (let i = 1; i < r.length; i++) {
    const [a, b] = [r[i - 1], r[i]];
    assert.ok(a.data > b.data || (a.data === b.data && a.rota.localeCompare(b.rota) < 0), `${a.rota} antes de ${b.rota}`);
  }
  assert.deepEqual(recentes({ eco, videos: [...videos].reverse() }), r, 'a ordem de entrada não importa');
});

test('publicação nova entra em primeiro; vídeo sem artigo não entra', () => {
  const novo = { ...videos.find((v) => v.status === 'publicado'), slug: 'novo', revisado_em: '2099-01-01' };
  const ficha = { ...novo, slug: 'ficha', status: 'ficha', youtube: { ...novo.youtube, publicado_em: '2099-01-02' } };
  const r = recentes({ eco, videos: [...videos, novo, ficha] }, 3);
  assert.equal(r[0].rota, '/videos/novo');
  assert.ok(!r.some((x) => x.rota === '/videos/ficha'));
  assert.equal(metaDoVideo(ficha).data, '2099-01-02');
});

test('home e catálogo mostram a mesma lista, na mesma ordem', () => {
  const daHome = [...(/<ul class="recentes"[\s\S]*?<\/ul>/.exec(ler('src/index.html'))[0]).matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/\.html$/, ''));
  const doCatalogo = [...(/recentes-title[\s\S]*?<\/ul>/.exec(ler('src/catalogo.html'))[0]).matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/^\.|\.html$/g, ''));
  assert.deepEqual(daHome, RECENTES.map((x) => x.rota));
  assert.deepEqual(doCatalogo.slice(0, daHome.length), daHome);
});

test('continuação: a relevância manda e nenhum destino concentra as indicações (NAV-06)', () => {
  const recebidas = {};
  for (const slug of paginasF5c(eco)) {
    const base = eco.nodes[slug];
    const comuns = (s) => (eco.nodes[s].temas ?? []).filter((t) => base.temas.includes(t)).length;
    const itens = sugestoes(slug, eco);
    const melhor = Math.max(0, ...Object.keys(eco.nodes).filter((s) => s !== slug).map(comuns));
    if (itens.length) assert.equal(comuns(itens[0].slug), melhor, `${slug}: há destino mais relevante`);
    for (const c of itens) recebidas[c.slug] = (recebidas[c.slug] ?? 0) + 1;
  }
  assert.ok(Math.max(...Object.values(recebidas)) <= 5, JSON.stringify(recebidas));
});
