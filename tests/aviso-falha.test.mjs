// Aviso de falha depois da publicação — spec evolução v2.0, DEP-12.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { TIPOS, avisar, lerMarca, montarCorpo } from '../scripts/gate/aviso-falha.mjs';

const REPO = 'dono/site';
const A = 'a'.repeat(40);
const B = 'b'.repeat(40);
const run = (o) => ({ id: 9, path: '.github/workflows/quality-gate.yml', conclusion: 'failure', head_sha: A, run_number: 5, html_url: 'https://x/run/9', ...o });
const JOBS = [
  { id: 1, name: 'Playwright chromium 2/2', conclusion: 'failure', html_url: 'https://x/job/1', steps: [{ name: 'npm ci', conclusion: 'success' }, { name: 'Playwright (chromium 2/2)', conclusion: 'failure' }] },
  { id: 2, name: 'Quality Gate', conclusion: 'failure', html_url: 'https://x/job/2', steps: [{ name: 'Resultado', conclusion: 'failure' }] },
];
const ANOTACOES = [
  { annotation_level: 'warning', message: 'Node.js 20 is deprecated' },
  { annotation_level: 'failure', message: 'Process completed with exit code 1.' },
  { annotation_level: 'failure', title: 'a.spec.js › botão <b>`x`</b> de @alguem' },
  { annotation_level: 'failure', title: 'a.spec.js › botão <b>`x`</b> de @alguem' },
];

/** GitHub de mentira: guarda as issues e obedece às chamadas do script. */
function github(issues = [], { semAnotacoes = false } = {}) {
  const comentarios = [];
  const api = async (metodo, caminho, corpo) => {
    if (metodo === 'GET' && /\/issues\?/.test(caminho)) return issues.filter((i) => i.state === 'open');
    if (metodo === 'GET' && /\/jobs\?/.test(caminho)) return { jobs: JOBS };
    if (metodo === 'GET' && /\/annotations/.test(caminho)) { if (semAnotacoes) throw new Error('403'); return ANOTACOES; }
    if (metodo === 'POST' && caminho.endsWith('/comments')) { comentarios.push(corpo.body); return {}; }
    if (metodo === 'POST') { const i = { number: issues.length + 1, state: 'open', user: { login: 'github-actions[bot]' }, ...corpo }; issues.push(i); return i; }
    if (metodo === 'PATCH') return Object.assign(issues.find((i) => i.number === Number(caminho.split('/').pop())), corpo);
    throw new Error(`${metodo} ${caminho}`);
  };
  return { api, issues, comentarios };
}

test('falha abre uma issue com commit, relatório, etapa, causa, impacto e correção', async () => {
  const g = github();
  await avisar(run(), REPO, g.api);
  assert.equal(g.issues.length, 1);
  const { body, assignees } = g.issues[0];
  assert.deepEqual(assignees, ['dono']);
  for (const t of [A, 'https://x/run/9', '`Playwright (chromium 2/2)`', 'a.spec.js › botão', '**Impacto:**', '### Como corrigir']) assert.ok(body.includes(t), t);
  assert.equal(body.split('a.spec.js › botão').length, 2, 'a repetição do mesmo teste conta uma vez');
  assert.doesNotMatch(body, /exit code|deprecated|job\/2/, 'só a causa, sem ruído nem o job que resume os outros');
  assert.doesNotMatch(body, /@alguem|<b>/, 'texto do log não menciona ninguém nem vira HTML');
});

test('sem as anotações, o aviso sai do mesmo jeito', async () => {
  const g = github([], { semAnotacoes: true });
  await avisar(run(), REPO, g.api);
  assert.match(g.issues[0].body, /Causa não identificada automaticamente/);
});

test('falha seguinte atualiza a mesma issue; commit mais novo que passa fecha', async () => {
  const g = github();
  await avisar(run(), REPO, g.api);
  await avisar(run({ head_sha: B, run_number: 6 }), REPO, g.api);
  assert.equal(g.issues.length, 1);
  assert.equal(lerMarca(g.issues[0].body, 'gate').sha, B);
  assert.match(g.comentarios.at(-1), /Falhou de novo/);
  // Resultado atrasado de um run mais velho não fecha a issue.
  await avisar(run({ conclusion: 'success', run_number: 4 }), REPO, g.api);
  assert.equal(g.issues[0].state, 'open');
  await avisar(run({ conclusion: 'success', head_sha: 'c'.repeat(40), run_number: 7 }), REPO, g.api);
  assert.equal(g.issues[0].state, 'closed');
});

test('gate que passa na repetição do mesmo commit é instável: não fecha sozinho, nem com commit novo', async () => {
  const g = github();
  await avisar(run(), REPO, g.api);
  await avisar(run({ conclusion: 'success' }), REPO, g.api);
  assert.match(g.comentarios.at(-1), /instável/);
  await avisar(run({ conclusion: 'failure', head_sha: B, run_number: 6 }), REPO, g.api);
  const n = g.comentarios.length;
  await avisar(run({ conclusion: 'success', head_sha: 'c'.repeat(40), run_number: 7 }), REPO, g.api);
  assert.equal(g.issues[0].state, 'open');
  assert.equal(g.comentarios.length, n, 'não repete o comentário a cada merge');
});

test('deploy que passa na repetição fecha; deploy e gate têm issues separadas', async () => {
  const g = github();
  const deploy = { path: '.github/workflows/deploy.yml' };
  await avisar(run(), REPO, g.api);
  await avisar(run(deploy), REPO, g.api);
  assert.equal(g.issues.length, 2);
  await avisar(run({ ...deploy, conclusion: 'success' }), REPO, g.api);
  assert.deepEqual(g.issues.map((i) => i.state), ['open', 'closed']);
});

test('cancelado, workflow desconhecido e issue de outra pessoa com a marca não contam', async () => {
  const falsa = { number: 1, state: 'open', user: { login: 'visitante' }, body: montarCorpo(TIPOS['quality-gate.yml'], run(), [], {}, REPO) };
  const g = github([falsa]);
  await avisar(run({ conclusion: 'cancelled' }), REPO, g.api);
  await avisar(run({ path: '.github/workflows/i18n-sync.yml' }), REPO, g.api);
  await avisar(run({ conclusion: 'success', head_sha: B, run_number: 6 }), REPO, g.api);
  assert.equal(falsa.state, 'open');
  await avisar(run(), REPO, g.api);
  assert.equal(g.issues.length, 2);
});

test('impacto do deploy depende de onde ele parou', () => {
  const { impacto } = TIPOS['deploy.yml'];
  const passos = (...p) => [{ name: 'Publicar', steps: p.map(([name, conclusion]) => ({ name, conclusion })) }];
  const enviar = 'Enviar ao S3 (sem apagar)';
  const marcar = 'Marcar a release como publicada';
  assert.match(impacto([{ name: 'Build', steps: [] }]), /Nada foi publicado/);
  assert.match(impacto(passos([enviar, 'skipped'])), /Nada foi publicado/);
  assert.match(impacto(passos([enviar, 'failure'])), /parou no meio/);
  assert.match(impacto(passos([enviar, 'success'], [marcar, 'success'], ['Smoke', 'failure'])), /foi publicada, mas/);
  assert.match(impacto(passos([enviar, 'success'], [marcar, 'success'], ['Smoke', 'success'])), /etapa posterior/);
});

test('workflow: nomes vigiados existem, permissão mínima e nada de código do PR', () => {
  const ler = (f) => readFileSync(`.github/workflows/${f}`, 'utf8');
  const aviso = parse(ler('aviso-falhas.yml'));
  const gatilho = aviso.on.workflow_run;
  assert.deepEqual([...gatilho.workflows].sort(), Object.keys(TIPOS).map((f) => parse(ler(f)).name).sort());
  assert.deepEqual(gatilho.branches, ['main']);
  assert.deepEqual(aviso.permissions, { contents: 'read', actions: 'read', checks: 'read', issues: 'write' });
  assert.match(aviso.jobs.aviso.if, /!= 'pull_request'/);
  assert.match(aviso.jobs.aviso.if, /head_repository\.full_name == github\.repository/);
  assert.doesNotMatch(ler('aviso-falhas.yml'), /ref:|download-artifact|secrets\./);
  // O impacto lê estes nomes no deploy.yml.
  const deploy = parse(ler('deploy.yml')).jobs.deploy;
  assert.equal(deploy.name, 'Publicar');
  const nomes = deploy.steps.map((s) => s.name);
  for (const n of ['Enviar ao S3 (sem apagar)', 'Marcar a release como publicada', 'Smoke']) assert.ok(nomes.includes(n), n);
});
