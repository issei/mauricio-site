// Regras do recibo de risco e do checklist (SPEC-rp-001, RF-rp-05 e RF-rp-06).
import test from 'node:test';
import assert from 'node:assert/strict';
import { contarRecibo, fraseRecibo, textoRecibo, contarChecklist, textoChecklist, CLASSIFICACOES } from '../src/js/riscos-de-produto.regras.js';

const linhas = [
  { risco: 'Valor', afirmacao: 'A', evidencia: 'piloto pago', classificacao: 'counts' },
  { risco: 'Usabilidade', afirmacao: 'B', evidencia: '', classificacao: 'weak' },
  { risco: 'Ético', afirmacao: 'C', evidencia: '', classificacao: 'unexamined' },
];

test('recibo: conta válidos e não examinados', () => {
  assert.deepEqual(contarRecibo(linhas), { validos: 1, naoExaminados: 1, total: 3 });
  assert.equal(fraseRecibo(contarRecibo(linhas)), 'Riscos com evidência válida: 1 de 3. Riscos não examinados: 1.');
});

test('recibo: começa com tudo não examinado', () => {
  const zero = linhas.map((l) => ({ ...l, classificacao: 'unexamined' }));
  assert.deepEqual(contarRecibo(zero), { validos: 0, naoExaminados: 3, total: 3 });
});

test('recibo: o texto copiado traz cada risco, a evidência e a classificação', () => {
  const t = textoRecibo(linhas);
  assert.match(t, /Valor\n {2}Afirmação a validar: A\n {2}Evidência e referência: piloto pago\n {2}Classificação: Evidência válida/);
  assert.match(t, /Evidência e referência: \(nenhuma\)/);
  assert.equal(Object.keys(CLASSIFICACOES).length, 4);
});

test('checklist: contagem e porcentagem arredondada', () => {
  assert.equal(contarChecklist(0, 18).frase, 'Itens verificados: 0 de 18 (0%).');
  assert.equal(contarChecklist(5, 18).pct, 28);
  assert.equal(contarChecklist(18, 18).pct, 100);
  assert.equal(contarChecklist(0, 0).pct, 0);
});

test('checklist: o texto copiado marca os itens feitos', () => {
  const t = textoChecklist([{ grupo: 'G', itens: [{ texto: 'um', marcado: true }, { texto: 'dois', marcado: false }] }]);
  assert.match(t, /G\n\[x\] um\n\[ \] dois/);
  assert.match(t, /1 de 2 \(50%\)/);
});
