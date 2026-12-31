/**
 * Regras puras do recibo de risco e do checklist da página /riscos-de-produto.
 * Spec: docs/specs/pages/riscos-de-produto/SPEC.md (RF-rp-05, RF-rp-06).
 * Sem DOM: testadas em tests/riscos-de-produto.regras.test.mjs.
 */

/** Classificações do recibo de risco (Specky), na ordem do artigo. */
export const CLASSIFICACOES = {
  counts: 'Evidência válida',
  weak: 'Evidência fraca',
  unverified: 'Não verificada',
  unexamined: 'Não examinada',
};

/**
 * Conta os riscos com evidência válida e os não examinados.
 * @param {{classificacao: string}[]} linhas
 */
export function contarRecibo(linhas) {
  const validos = linhas.filter((l) => l.classificacao === 'counts').length;
  const naoExaminados = linhas.filter((l) => l.classificacao === 'unexamined').length;
  return { validos, naoExaminados, total: linhas.length };
}

/** Frase do contador do recibo, para leitor de tela e para a tela. */
export function fraseRecibo({ validos, naoExaminados, total }) {
  return `Riscos com evidência válida: ${validos} de ${total}. Riscos não examinados: ${naoExaminados}.`;
}

/**
 * Texto do recibo para copiar.
 * @param {{risco: string, afirmacao: string, evidencia: string, classificacao: string}[]} linhas
 */
export function textoRecibo(linhas) {
  const partes = linhas.map((l) => [
    `${l.risco}`,
    `  Afirmação a validar: ${l.afirmacao}`,
    `  Evidência e referência: ${l.evidencia.trim() || '(nenhuma)'}`,
    `  Classificação: ${CLASSIFICACOES[l.classificacao] ?? l.classificacao}`,
  ].join('\n'));
  return ['Recibo de risco', '', ...partes, '', fraseRecibo(contarRecibo(linhas))].join('\n');
}

/** Contagem e porcentagem do checklist. */
export function contarChecklist(marcados, total) {
  const pct = total ? Math.round((marcados / total) * 100) : 0;
  return { marcados, total, pct, frase: `Itens verificados: ${marcados} de ${total} (${pct}%).` };
}

/**
 * Texto do checklist para copiar.
 * @param {{grupo: string, itens: {texto: string, marcado: boolean}[]}[]} grupos
 */
export function textoChecklist(grupos) {
  const itens = grupos.flatMap((g) => g.itens);
  const linhas = grupos.flatMap((g) => [g.grupo, ...g.itens.map((i) => `[${i.marcado ? 'x' : ' '}] ${i.texto}`), '']);
  return ['Checklist de Product Discovery', '', ...linhas, contarChecklist(itens.filter((i) => i.marcado).length, itens.length).frase].join('\n');
}
