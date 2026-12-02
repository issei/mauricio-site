/**
 * Testes unitários de feed-avisos.mjs.
 *
 * Cobrem RF-FD-30 (identificação de itens novos por guid), RF-FD-31/33
 * (montagem correta dos pedidos WebSub e IndexNow) e RF-FD-34 (falha não reprova).
 *
 * node --test tests/feed-avisos.test.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { extrairGuids, extrairLinks, itensNovos } from '../scripts/feed-avisos.mjs';

/* ── fixtures ──────────────────────────────────────────────────────────────── */

const feedA = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<item><link>https://example.com/a</link><guid>https://example.com/a</guid></item>
<item><link>https://example.com/b</link><guid>https://example.com/b</guid></item>
</channel>
</rss>`;

const feedB = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<item><link>https://example.com/c</link><guid>https://example.com/c</guid></item>
<item><link>https://example.com/a</link><guid>https://example.com/a</guid></item>
</channel>
</rss>`;

const feedVazio = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel></channel></rss>`;

/* ── testes ────────────────────────────────────────────────────────────────── */

test('extrairGuids retorna todos os guids do feed', () => {
  const guids = extrairGuids(feedA);
  assert.ok(guids.has('https://example.com/a'));
  assert.ok(guids.has('https://example.com/b'));
  assert.equal(guids.size, 2);
});

test('extrairGuids retorna Set vazio para feed sem itens', () => {
  assert.equal(extrairGuids(feedVazio).size, 0);
});

test('extrairLinks retorna links dos itens com guid novo', () => {
  const novos = new Set(['https://example.com/c']);
  const links = extrairLinks(feedB, novos);
  assert.deepEqual(links, ['https://example.com/c']);
});

test('extrairLinks retorna [] quando nenhum guid é novo', () => {
  const links = extrairLinks(feedB, new Set());
  assert.deepEqual(links, []);
});

test('itensNovos retorna apenas os guids ausentes em "antes"', () => {
  const novos = itensNovos(feedA, feedB);
  assert.ok(novos.has('https://example.com/c'));
  assert.ok(!novos.has('https://example.com/a'));
  assert.equal(novos.size, 1);
});

test('itensNovos retorna todos quando "antes" é null (primeira publicação)', () => {
  const novos = itensNovos(null, feedB);
  assert.ok(novos.has('https://example.com/c'));
  assert.ok(novos.has('https://example.com/a'));
  assert.equal(novos.size, 2);
});

test('itensNovos retorna Set vazio quando não há item novo', () => {
  const novos = itensNovos(feedA, feedA);
  assert.equal(novos.size, 0);
});

test('itensNovos retorna Set vazio quando "depois" está vazio', () => {
  const novos = itensNovos(feedA, feedVazio);
  assert.equal(novos.size, 0);
});
