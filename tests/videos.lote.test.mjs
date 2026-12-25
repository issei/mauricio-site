// Travas do merge autônomo de lotes de vídeo (SDD-fase-2 §11). Rodar: node --test tests/videos.lote.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hashDoArtigo, problemasDaValidacao, problemasDoMerge, REVISADO_POR } from '../scripts/videos/lote.mjs';

const texto = `---\nid: AAAAAAAAAA1\nstatus: publicado\ntemas: [ia]\nresumo: "R."\nrevisado_por: "${REVISADO_POR}"\n---\nFrase [00:10].\n`;
const ok = { veredito: 'aprovado', pendentes: [] };
const relatorio = { hash: hashDoArtigo(texto), transcricao: ok, fontes: ok };
const base = () => ({
  pr: { state: 'OPEN', isDraft: false, baseRefName: 'main', headRefName: 'claude/videos-lote-1', isCrossRepository: false, mergeable: 'MERGEABLE' },
  arquivos: ['content/videos/AAAAAAAAAA1.md', 'content/videos/AAAAAAAAAA1.validacao.json', 'src/en/videos/a.html', 'public/busca/pt.json'],
  atras: 0,
  checks: [{ name: 'Quality Gate', status: 'completed', conclusion: 'success' }, { name: 'sync', status: 'completed', conclusion: 'skipped' }],
  mainRuns: { 'deploy.yml': 'success', 'quality-gate.yml': 'success' },
  artigos: [{ id: 'AAAAAAAAAA1', texto, relatorio }],
});
const com = (mudanca) => problemasDoMerge({ ...base(), ...mudanca }).join('\n');

test('lote completo passa', () => assert.equal(com({}), ''));

test('cada condição do merge barra sozinha', () => {
  assert.match(com({ atras: 1 }), /atrás da main/);
  assert.match(com({ arquivos: ['AGENTS.md'] }), /fora do escopo/);
  assert.match(com({ arquivos: ['.github/workflows/deploy.yml'] }), /risco R2/);
  assert.match(com({ checks: [] }), /Quality Gate/);
  assert.match(com({ checks: [...base().checks, { name: 'x', status: 'in_progress', conclusion: null }] }), /checks sem sucesso: x/);
  assert.match(com({ mainRuns: { 'deploy.yml': 'success', 'quality-gate.yml': 'failure' } }), /quality-gate.yml da main: failure/);
  assert.match(com({ mainRuns: {} }), /sem execução/);
  assert.match(com({ pr: { ...base().pr, isCrossRepository: true } }), /branch inesperada/);
  assert.match(com({ artigos: [] }), /nenhum artigo/);
});

test('texto alterado depois da revisão, reprovação e assinatura humana barram', () => {
  const p = (t, r) => problemasDaValidacao('x', t, r).join('\n');
  assert.equal(p(texto, relatorio), '');
  assert.equal(p(texto.replaceAll('\n', '\r\n'), relatorio), '', 'fim de linha não conta');
  assert.match(p(texto.replace('Frase', 'Outra'), relatorio), /mudou depois/);
  assert.match(p(texto, null), /sem relatório/);
  assert.match(p(texto, { ...relatorio, fontes: { veredito: 'reprovado' } }), /revisor de fontes/);
  assert.match(p(texto, { ...relatorio, transcricao: { ...ok, pendentes: ['x'] } }), /pendências/);
  assert.match(p(texto.replace(REVISADO_POR, 'Maurício Yokoyama Issei'), relatorio), /automatizada/);
});
