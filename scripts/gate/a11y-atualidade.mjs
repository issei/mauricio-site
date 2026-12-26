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
 * Publicar um artigo também muda, nestas páginas, trechos gerados que mostram dados e não interface:
 * - no bloco CATALOGO, as contagens por tema ("65 vídeos, 51 com artigo" ou "6 vídeos, todos com artigo");
 * - nas listas "Recentes" do catálogo e da página inicial, quais itens aparecem.
 * Commit que só muda isso não é mudança de interface. Marcação, classe, número de itens,
 * outro texto ou qualquer coisa fora desses trechos continua sendo.
 */
const soEstrutura = (lista) => lista.replace(/ (href|datetime)="[^"]*"/g, '').replace(/>[^<]+</g, '><');
const NEUTROS = {
  'src/catalogo.html': (html) => html.replace(/<!-- CATALOGO:START -->[\s\S]*?<!-- CATALOGO:END -->/, (bloco) => bloco
    .replace(/(<section id="recentes"[\s\S]*?)(<ul[\s\S]*?<\/ul>)/, (_, antes, lista) => antes + soEstrutura(lista))
    .replace(/\d+|todos(?= com artigo)/g, '#')),
  'src/index.html': (html) => html.replace(/<!-- HM:START[\s\S]*?<!-- HM:END -->/, (bloco) => bloco
    .replace(/<ul class="recentes"[\s\S]*?<\/ul>/, soEstrutura)),
};
const MISTAS = Object.keys(NEUTROS);

/** O commit, nas páginas mistas, só mudou trechos de dados? */
const soDados = (git, sha) => MISTAS.every((f) => {
  const [antes, depois] = [`${sha}^`, sha].map((r) => git('show', `${r}:${f}`));
  return antes === depois || Boolean(antes && depois && NEUTROS[f](antes) === NEUTROS[f](depois));
});

/** Último commit com mudança autoral em src/. */
function ultimaInterface(git) {
  const fora = GERADOS.map((g) => `:(exclude)${g}`);
  const resto = ultimo(git, 'src', ...fora, ...MISTAS.map((f) => `:(exclude)${f}`));
  // Só interessam os commits das páginas mistas mais novos que o último commit do resto da interface.
  const desde = resto ? [`${resto.sha}..HEAD`] : ['HEAD'];
  const shas = (git('log', '--format=%H %cI', ...desde, '--', ...MISTAS) || '').split('\n').filter(Boolean);
  const autoral = shas.map((l) => l.split(' ')).find(([sha]) => !soDados(git, sha));
  if (!autoral) return resto;
  // Branches paralelas: vale a data mais nova, não a ordem do histórico.
  if (resto && new Date(resto.data) > new Date(autoral[1])) return resto;
  return { sha: autoral[0], data: autoral[1] };
}

/**
 * Refaz o critério de atualidade do REPORT.md.
 * - commits que só tocam arquivos gerados (GERADOS) não contam como mudança de interface;
 * - commit que, no catálogo e na página inicial, só muda contagens e itens recentes também não conta (NEUTROS);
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

  const ui = ultimaInterface(git);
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
