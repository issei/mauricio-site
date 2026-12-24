// Guardrails do deploy — spec evolução v2.0, DEP-01..11, CA-05, CA-06, CA-08.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { parse } from 'yaml';
import { ESSENCIAIS, verificar } from '../scripts/deploy/artefato.mjs';
import { candidatos, decidir } from '../scripts/deploy/exclusoes.mjs';
import { CASOS, testar } from '../scripts/deploy/smoke.mjs';
import { classificar } from '../scripts/gate/risco.mjs';

const SHA = 'a'.repeat(40);
const dir = mkdtempSync(join(tmpdir(), 'dist-'));
test.after(() => rmSync(dir, { recursive: true, force: true }));
const grava = (f, t = 'x') => { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), t); };
for (const f of ESSENCIAIS) grava(f);
for (let i = 0; i < 100; i++) grava(`p${i}.html`);
grava('release.json', JSON.stringify({ sha: SHA }));

test('artefato completo passa; release trocada, essencial ausente e static/ reprovam', () => {
  assert.deepEqual(verificar(dir, SHA), []);
  assert.match(verificar(dir, 'b'.repeat(40)).join(), /release\.json identifica/);
  assert.match(verificar(join(dir, 'nada'), SHA).join(), /não existe/);
  rmSync(join(dir, 'llms.txt'));
  grava('static/a.mp3');
  const p = verificar(dir, SHA).join('\n');
  assert.match(p, /ausente: llms\.txt/);
  assert.match(p, /static\/ é mantido à mão/);
  grava('llms.txt');
  rmSync(join(dir, 'static'), { recursive: true });
});

test('segredo no artefato reprova sem aparecer na mensagem', () => {
  // Montados em partes: nenhum parece segredo neste arquivo.
  const falsos = ['AKIA' + 'Q'.repeat(16), 'ghp_' + 'a1'.repeat(18), 'AIza' + 'x'.repeat(35)];
  for (const s of falsos) {
    grava('js/a.js', `const k="${s}"`);
    const p = verificar(dir, SHA).join();
    assert.match(p, /possível segredo .* em js\/a\.js/);
    assert.ok(!p.includes(s));
  }
  rmSync(join(dir, 'js'), { recursive: true });
});

test('exclusões: só o que a release anterior publicou ou asset com hash', () => {
  const plano = ['(dryrun) upload: dist/a to s3://b/a', '(dryrun) delete: s3://b/velha.html',
    '(dryrun) delete: s3://b/assets/devin-BRjrEIyn.js', '(dryrun) delete: s3://b/enviado à mão.pdf'].join('\n');
  const c = candidatos(plano, 'b');
  assert.equal(c.length, 3);
  assert.deepEqual(decidir(c, new Set(['velha.html'])), {
    apagar: ['velha.html', 'assets/devin-BRjrEIyn.js'], manter: ['enviado à mão.pdf'],
  });
  // Sem manifesto não há prova de recuperação: página fica.
  assert.deepEqual(decidir(c, null).apagar, ['assets/devin-BRjrEIyn.js']);
});

test('exclusões: volume anômalo mantém as páginas, com liberação explícita apaga; static/ nunca', () => {
  const m = Array.from({ length: 41 }, (_, i) => `p${i}.html`);
  const r = decidir(m, new Set(m));
  assert.equal(r.anomalo, 41);
  assert.deepEqual(r.apagar, []);
  assert.equal(decidir(m, new Set(m), { permitir: true }).apagar.length, 41);
  const s = decidir(['static/audio/x.m4a', 'p1.html'], new Set(['static/audio/x.m4a']), { permitir: true });
  assert.ok(s.erro);
  assert.deepEqual(s.apagar, []);
});

test('smoke: acusa indisponibilidade, tipo errado e release diferente', async () => {
  const tipos = { '/llms.txt': 'text/plain', '/feed.xml': 'application/rss+xml', '/.well-known/api-catalog': 'application/json' };
  const servidor = (muda = {}) => async (url, { headers }) => {
    const c = new URL(url).pathname;
    const tipo = headers.accept === 'text/markdown' ? 'text/markdown' : tipos[c] || 'text/html';
    const r = { status: 200, tipo, corpo: c === '/release.json' ? JSON.stringify({ sha: SHA }) : 'ok', ...muda[c] };
    return new Response(r.corpo, { status: r.status, headers: { 'content-type': r.tipo } });
  };
  assert.deepEqual(await testar('https://x', SHA, servidor()), []);
  assert.match((await testar('https://x', SHA, servidor({ '/catalogo': { status: 503 } }))).join(), /catalogo.*503/);
  assert.match((await testar('https://x', SHA, servidor({ '/feed.xml': { tipo: 'binary/octet-stream' } }))).join(), /feed\.xml.*Content-Type/);
  assert.match((await testar('https://x', 'b'.repeat(40), servidor())).join(), /esperado b/);
  assert.ok(CASOS.length < 15, 'smoke cresceu: regressão ampla é do Quality Gate');
});

const deploy = parse(readFileSync('.github/workflows/deploy.yml', 'utf8'));
const passos = (job) => deploy.jobs[job].steps;

test('workflow: independente do Quality Gate, um por vez e sem cancelar', () => {
  assert.ok(!deploy.on.workflow_run, 'deploy não espera outro workflow');
  assert.deepEqual(Object.keys(deploy.jobs), ['build', 'deploy']);
  assert.deepEqual(deploy.concurrency, { group: 'deploy-producao', 'cancel-in-progress': false });
  assert.ok(!JSON.stringify(deploy.jobs).match(/playwright|quality-gate|npm run gate/i));
});

test('workflow: o job que instala dependências não obtém credencial', () => {
  assert.equal(deploy.permissions['id-token'], undefined);
  assert.equal(deploy.jobs.build.permissions, undefined);
  assert.equal(deploy.jobs.deploy.permissions['id-token'], 'write');
  assert.ok(passos('build').some((s) => s.run === 'npm ci'));
  assert.ok(!passos('deploy').some((s) => /npm (ci|install)/.test(s.run || '')));
});

test('workflow: checagens antes da credencial; exclusão depois do envio; marca antes da invalidação', () => {
  const nomes = passos('deploy').map((s) => s.name);
  const ordem = ['Verificar o artefato', 'Test Edge Function', 'Conferir a release no ar', 'Configure AWS Credentials',
    'Enviar ao S3 (sem apagar)', 'Publish CloudFront Function (viewer-request)', 'Remover o que saiu do site',
    'Marcar a release como publicada', 'Invalidate CloudFront Cache', 'Smoke'].map((n) => nomes.indexOf(n));
  assert.ok(!ordem.includes(-1), nomes.join(' | '));
  assert.deepEqual(ordem, [...ordem].sort((a, b) => a - b));
  // .well-known/ é pasta oculta: sem isto o artefato chega sem ela.
  const up = passos('build').find((s) => s.name === 'Guardar o artefato');
  assert.equal(up.with['include-hidden-files'], true);
});

test('risco: infraestrutura é R3, workflow é R2, conteúdo é R1', () => {
  assert.equal(classificar(['src/rattle.html', 'content/x.md']).classe, 'R1');
  assert.equal(classificar(['.github/workflows/deploy.yml']).classe, 'R2');
  assert.equal(classificar(['infra/cloudfront-functions/viewer-request.js']).classe, 'R2');
  for (const f of ['infra/scripts/x.sh', 'infra/iam-role.json', '.env.local', 'scripts/setup-dns-aid-route53.sh'])
    assert.equal(classificar(['src/a.html', f]).classe, 'R3', f);
});
