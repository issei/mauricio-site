// Critério de atualidade do REPORT.md sem os commits de página gerada.
// Spec evolução v2.0, A02 / AUT-07 / CA-04. Usado por scripts/a11y-static.mjs; função pura
// (recebe `git(...args) → stdout|null`) para ser testada sem repositório.

/** O que é 100% gerado em src/ (docs/ARTEFATOS-GERADOS.md): commit que só toca nisso não é mudança de interface. */
const GERADOS = ['src/en', 'src/videos', 'src/videos.html', 'src/temas'];

const ultimo = (git, ...caminhos) => {
  const l = git('log', '-1', '--format=%H %cI', '--', ...caminhos);
  const [sha, data] = (l || '').split(' ');
  return sha ? { sha, data } : null;
};

/**
 * Refaz o critério de atualidade do REPORT.md.
 * - commits que só tocam arquivos gerados (GERADOS) não contam como mudança de interface;
 * - num clone raso, um commit de fronteira parece tocar todos os arquivos: se a resposta
 *   depende dele, o resultado é NÃO VERIFICADO (aviso), nunca aprovado nem reprovado.
 * @param {string} texto  saída do verify-a11y.py
 * @param {(…args:string[]) => string|null} git
 * @returns {{descontar:number, aviso:string|null}} quantos erros são artefato do critério
 *   (freshness + o gate-declared que ele provoca) e a linha a imprimir.
 */
export function reavaliarAtualidade(texto, git) {
  const erros = texto.split('\n').filter((l) => l.startsWith('✗ ['));
  const outros = erros.filter((l) => !/^✗ \[(freshness|gate-declared)\]/.test(l)).length;
  const temFresh = erros.some((l) => l.startsWith('✗ [freshness]'));
  const declarouPass = erros.some((l) => /^✗ \[gate-declared\].*declares the static gate PASS/.test(l));
  // Sem o freshness, o "declara PASS mas achou N" só continua verdadeiro se sobrar outro erro.
  const descontarFresh = temFresh ? 1 + (declarouPass && outros === 0 ? 1 : 0) : 0;

  const ui = ultimo(git, 'src', ...GERADOS.map((g) => `:(exclude)${g}`));
  const rep = ultimo(git, 'REPORT.md');
  if (!ui || !rep) return { descontar: 0, aviso: null }; // sem git: vale o veredito do script

  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    const fronteira = new Set((git('rev-list', '--max-parents=0', 'HEAD') || '').split('\n'));
    if (fronteira.has(ui.sha) || fronteira.has(rep.sha)) {
      return {
        descontar: descontarFresh,
        aviso: '⚠ [a11y-static] atualidade do REPORT.md NÃO VERIFICADA: histórico raso demais. ' +
          'Rode `git fetch --unshallow` (no CI: fetch-depth: 0).',
      };
    }
  }
  if (new Date(rep.data) < new Date(ui.data)) {
    // Interface autoral mudou depois do relatório. Se o script não acusou (não deveria acontecer),
    // o aviso deixa o caso visível em vez de silenciá-lo.
    return { descontar: 0, aviso: temFresh ? null : `⚠ [a11y-static] REPORT.md (${rep.data}) anterior à interface (${ui.data}).` };
  }
  return {
    descontar: descontarFresh,
    aviso: temFresh
      ? `· [a11y-static] atualidade ok: REPORT.md (${rep.data.slice(0, 16)}) não é anterior à última mudança autoral em src/ (${ui.data.slice(0, 16)}); commit que só regenera páginas não conta.`
      : null,
  };
}
