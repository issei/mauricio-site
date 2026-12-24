// Gate estático do A11Y.md (tools/a11y/verify-a11y.py) com teto: o script reprova hoje por falsos
// positivos conhecidos (A11Y-DECISIONS.md: role="list") e por violações já registradas em EXCEPTIONS.md,
// então exigir "zero" derrubaria o gate sem informação. O que se cobra é que o nº de erros NÃO SUBA
// (tests/a11y/static-baseline.json). `--update` baixa o teto depois de uma correção.
// Sem Python no ambiente: avisa "NÃO RODOU" e sai 0 — o REPORT.md declara isso, nunca omite.
//
// Atualidade do REPORT.md (spec evolução v2.0, A02 / AUT-07 / CA-04): o verify-a11y.py compara o
// último commit em src/ com o último commit do REPORT.md. Num clone raso (o checkout padrão do CI)
// os dois são o MESMO commit e a regra passa sempre; num clone completo, um commit que só regenera
// o espelho src/en/ (bot do Argos) reprova a regra sem que a interface tenha mudado. Resultado: o
// mesmo SHA dava PASS no CI e FAIL na máquina. Aqui a regra é refeita SÓ para esse critério:
//   - commits que tocam apenas arquivos gerados (src/en, src/videos, src/videos.html, src/temas) não contam como mudança de interface — a varredura
//     axe das páginas /en/ continua no gate, nada sai da validação de acessibilidade em inglês;
//   - clone raso → "NÃO VERIFICADO" (aviso), nunca "aprovado". O job estático do CI busca o
//     histórico completo (fetch-depth: 0) para a regra valer lá também.
// O verify-a11y.py não é editado (vem do padrão A11Y.md e é atualizado por cópia).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { reavaliarAtualidade } from './gate/a11y-atualidade.mjs';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const BASE = join(ROOT, 'tests/a11y/static-baseline.json');
const candidatos = [join(ROOT, '.venv-i18n/Scripts/python.exe'), join(ROOT, '.venv-i18n/bin/python'), 'python3', 'python'];

let saida = null;

for (const py of candidatos) {
  if (py.includes('.venv') && !existsSync(py)) continue;
  const r = spawnSync(py, [join(ROOT, 'tools/a11y/verify-a11y.py'), ROOT, '--src', join(ROOT, 'src')], { encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  if (!r.error && /(PASS|FAIL)/.test(r.stdout)) { saida = r.stdout; break; }
}
if (!saida) {
  console.log('⚠ [a11y-static] NÃO RODOU: nenhum Python com verify-a11y.py disponível.');
  process.exit(0);
}

const m = saida.match(/FAIL — (\d+) error\(s\), (\d+) warning\(s\)/);
const atual = m ? { errors: +m[1], warnings: +m[2] } : { errors: 0, warnings: +(saida.match(/(\d+) warning/)?.[1] ?? 0) };

const { descontar, aviso } = reavaliarAtualidade(saida, (...a) => {
  const r = spawnSync('git', ['-C', ROOT, ...a], { encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim() : null;
});
if (aviso) console.log(aviso);
if (descontar) {
  atual.errors -= descontar;
  saida = saida.split('\n').filter((l) => !/^✗ \[(freshness|gate-declared)\]/.test(l)).join('\n');
}
if (process.argv.includes('--update')) {
  writeFileSync(BASE, JSON.stringify(atual, null, 2) + '\n');
  console.log(`✓ [a11y-static] teto gravado: ${atual.errors} erro(s), ${atual.warnings} aviso(s)`);
  process.exit(0);
}
const teto = JSON.parse(readFileSync(BASE, 'utf8'));
if (atual.errors > teto.errors) {
  console.error(saida.split('\n').filter((l) => l.startsWith('✗')).join('\n'));
  console.error(`✗ [a11y-static] ${atual.errors} erro(s) > teto ${teto.errors}. Corrija o que subiu (não mexa no teto).`);
  process.exit(1);
}
const nota = atual.errors < teto.errors ? ` — abaixo do teto (${teto.errors}); rode \`node scripts/a11y-static.mjs --update\` para travar o ganho` : '';
console.log(`✓ [a11y-static] ${atual.errors} erro(s) (teto ${teto.errors}), ${atual.warnings} aviso(s)${nota}`);
