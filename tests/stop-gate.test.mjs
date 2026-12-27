// Hook Stop e critério de atualidade — spec evolução v2.0, AUT-01, 02, 03, 06, 07; CA-02 e CA-04.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { documental, impressaoDigital, listarAlteracoes } from '../scripts/gate/alteracoes.mjs';
import { diagnosticar, planejar } from '../scripts/gate/stop-plano.mjs';
import { reavaliarAtualidade } from '../scripts/gate/a11y-atualidade.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const temp = [];
test.after(() => temp.forEach((d) => rmSync(d, { recursive: true, force: true })));

function repo() {
  const d = mkdtempSync(join(tmpdir(), 'gate-'));
  temp.push(d);
  const git = (...a) => {
    const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd: d, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout.trim();
  };
  const grava = (f, t) => { mkdirSync(join(d, f, '..'), { recursive: true }); writeFileSync(join(d, f), t); };
  git('init', '-q', '-b', 'main');
  for (const f of ['src/a.html', 'src/b.html', 'src/c.html', 'docs/x.md']) grava(f, `${f} conteúdo inicial\n`);
  git('add', '.'); git('commit', '-qm', 'base');
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  return { d, git, grava };
}

test('detecta commit da branch, staged, não rastreado, exclusão e os dois lados da renomeação', () => {
  const { d, git, grava } = repo();
  assert.deepEqual(listarAlteracoes(d).arquivos, []);
  grava('content/commitado.md', '1'); git('add', '.'); git('commit', '-qm', 'x');
  grava('scripts/staged.mjs', '1'); git('add', '.');
  grava('public/ação.md', '1');
  rmSync(join(d, 'src/a.html'));
  git('mv', 'src/b.html', 'src/novo.html');
  assert.deepEqual(listarAlteracoes(d).arquivos, ['content/commitado.md', 'public/ação.md', 'scripts/staged.mjs',
    'src/a.html', 'src/b.html', 'src/novo.html'].sort());
});

test('falha do Git é erro, não "nada mudou"', () => {
  const d = mkdtempSync(join(tmpdir(), 'semgit-'));
  temp.push(d);
  assert.throws(() => listarAlteracoes(d), /git diff/);
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts/stop-gate.mjs')], { cwd: d, input: '{}', encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /nada foi verificado/);
  // Segunda tentativa no mesmo turno: avisa e encerra, sem laço.
  const r2 = spawnSync(process.execPath, [join(ROOT, 'scripts/stop-gate.mjs')], { cwd: d, input: '{"stop_hook_active":true}', encoding: 'utf8' });
  assert.equal(r2.status, 0);
  assert.match(JSON.parse(r2.stdout).systemMessage, /nada foi verificado/);
});

test('hook: reprova com a causa no stderr, não repete no mesmo turno, não roda de novo o aprovado', () => {
  const { d, grava } = repo();
  const hook = (ev = {}) => spawnSync(process.execPath, [join(ROOT, 'scripts/stop-gate.mjs')], { cwd: d, input: JSON.stringify(ev), encoding: 'utf8' });
  // Gate de mentira no lugar do real: conta execuções e reprova enquanto existir "quebrado".
  grava('scripts/quality-gate.mjs', `import { existsSync, appendFileSync } from 'node:fs';
appendFileSync('.git/execucoes', 'x');
if (existsSync('content/quebrado')) { console.log('── etapa x ──\\ncausa: link quebrado\\n'); console.error('✗ [gate] FALHOU em: etapa x (exit 1, 0.1 s)'); process.exit(1); }
console.log('PENDENTE i18n: espelhos velhos');`);
  const execucoes = () => readFileSync(join(d, '.git/execucoes'), 'utf8').length;
  grava('content/quebrado', '1');
  let r = hook();
  assert.equal(r.status, 2);
  assert.match(r.stderr, /causa: link quebrado/);
  r = hook({ stop_hook_active: true });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /continua reprovado/);
  assert.equal(execucoes(), 1);
  rmSync(join(d, 'content/quebrado'));
  r = hook({ stop_hook_active: true });
  assert.equal(r.status, 0, r.stderr);
  assert.match(JSON.parse(r.stdout).systemMessage, /PENDENTE i18n/);
  assert.equal(hook().status, 0);
  assert.equal(execucoes(), 2, 'conteúdo aprovado não roda de novo');
});

test('só documentação não aciona o gate; plano por natureza da mudança', () => {
  for (const f of ['docs/a.md', 'knowledge/x.md', 'README.md', '.claude/skills/a/SKILL.md']) assert.ok(documental(f), f);
  for (const f of ['content/a.md', 'public/a.md', '.claude/settings.json', '.github/workflows/deploy.yml']) assert.ok(!documental(f), f);
  assert.deepEqual(planejar(['scripts/x.mjs', 'content/a.md'], ['devin']).args, ['--no-e2e']);
  assert.deepEqual(planejar(['src/devin.html', 'scripts/x.mjs'], ['devin']).args, ['--paginas', 'devin']);
  assert.deepEqual(planejar(['src/js/shared/x.js'], ['devin']).args, ['--full', '--leve']);
});

test('impressão digital muda com o conteúdo', () => {
  const { d, grava } = repo();
  const a = impressaoDigital(['src/a.html'], 'b', d);
  assert.equal(impressaoDigital(['src/a.html'], 'b', d), a);
  grava('src/a.html', 'outro');
  assert.notEqual(impressaoDigital(['src/a.html'], 'b', d), a);
});

test('diagnóstico não vaza segredo', () => {
  const s = 'ghp_' + 'a1'.repeat(18);
  const t = diagnosticar(`── e ──\nerro ${s}\ntoken: abcdefgh12345\n✗ [gate] FALHOU em: e (exit 1, 1 s)`);
  assert.match(t, /FALHOU em: e/);
  assert.ok(!t.includes(s) && !t.includes('abcdefgh12345'));
});

test('permissões: só scripts que existem, sem liberar scripts/ inteiro', () => {
  const { permissions } = JSON.parse(readFileSync(join(ROOT, '.claude/settings.json'), 'utf8'));
  const nodes = permissions.allow.filter((p) => p.startsWith('Bash(node '));
  assert.ok(nodes.length > 10);
  for (const p of nodes) {
    const m = p.match(/^Bash\(node (scripts\/[\w/-]+\.mjs):\*\)$/);
    assert.ok(m, `regra ampla ou malformada: ${p}`);
    assert.ok(existsSync(join(ROOT, m[1])), m[1]);
  }
  assert.ok(!permissions.allow.some((p) => /videos\/|deploy\//.test(p)), 'scripts com credencial pedem confirmação');
});

/* ── Atualidade do REPORT.md (A02) ── */
const FRESH = '✗ [freshness] REPORT.md is older\n✗ [gate-declared] REPORT.md declares the static gate PASS, but this run found 1 error(s).';
const gitDe = (d) => (...a) => {
  const r = spawnSync('git', a, { cwd: d, encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim() : null;
};
function historico(...passos) {
  const { d, git, grava } = repo();
  passos.forEach((passo, i) => {
    const [f, conteudo] = [passo].flat();
    grava(f, conteudo ?? `${i}`); git('add', '.');
    const data = `2026-12-0${i + 1}T10:00:00+00:00`;
    const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', 'commit', '-qm', f],
      { cwd: d, env: { ...process.env, GIT_COMMITTER_DATE: data, GIT_AUTHOR_DATE: data } });
    assert.equal(r.status, 0);
  });
  return d;
}

test('atualidade: commit só de página gerada não envelhece o relatório', () => {
  const d = historico('src/a.html', 'REPORT.md', 'src/en/a.html');
  assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 2);
  // Outro erro real continua valendo, e o gate-declared com ele.
  assert.equal(reavaliarAtualidade(`${FRESH}\n✗ [aria] x`, gitDe(d)).descontar, 1);
});

test('atualidade: artigo de vídeo novo, que regrava a ficha, o índice e o tema, não envelhece o relatório', () => {
  const d = historico('src/a.html', 'REPORT.md', 'src/videos/v.html', 'src/videos.html', 'src/temas/t.html');
  assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 2);
});

test('atualidade: interface autoral mais nova que o relatório continua reprovando', () => {
  const d = historico('REPORT.md', 'src/a.html', 'src/en/a.html');
  assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 0);
});

const catalogo = (bloco, fora = 'Conteúdos') => ['src/catalogo.html', `<h1>${fora}</h1><!-- CATALOGO:START -->${bloco}<!-- CATALOGO:END -->`];

test('atualidade: no catálogo, só a contagem gerada mudar não envelhece o relatório', () => {
  const d = historico('src/a.html', catalogo('<p>65 vídeos, 50 com artigo</p>'), 'REPORT.md', catalogo('<p>65 vídeos, 51 com artigo</p>'), 'src/videos/v.html');
  assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 2);
});

test('atualidade: o último vídeo do tema ganhar artigo ("5" vira "todos") não envelhece o relatório', () => {
  const de = catalogo('<p>6 vídeos, 5 com artigo</p>');
  const d = historico('src/a.html', de, 'REPORT.md', catalogo('<p>6 vídeos, todos com artigo</p>'));
  assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 2);
  const outro = historico('src/a.html', de, 'REPORT.md', catalogo('<p>todos os vídeos, 5 com artigo</p>'));
  assert.equal(reavaliarAtualidade(FRESH, gitDe(outro)).descontar, 0);
});

test('atualidade: texto, marcação ou número fora do bloco do catálogo continua reprovando', () => {
  const antes = catalogo('<p>65 vídeos</p>', 'Conteúdos 1');
  for (const depois of [catalogo('<p>65 textos</p>', 'Conteúdos 1'), catalogo('<b>65 vídeos</b>', 'Conteúdos 1'), catalogo('<p>65 vídeos</p>', 'Conteúdos 2')]) {
    // A contagem que muda depois não esconde a mudança autoral anterior.
    const d = historico('src/a.html', antes, 'REPORT.md', depois, [depois[0], depois[1].replace('65', '66')]);
    assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 0, depois[1]);
  }
});

const item = (slug, meta, marca = 'li') => `<${marca} class="ct-item"><a href="/videos/${slug}" class="ct-link">${slug}</a><span class="ct-meta">${meta}</span></${marca}>`;
const recentes = (...itens) => catalogo(`<section id="recentes"><h2>Recentes</h2><ul class="ct-lista">${itens.join('')}</ul></section><p>65 vídeos</p>`);
const inicial = (itens, resto = 'Olá') => ['src/index.html', `<!-- HM:START — gerado --><h1>${resto}</h1><ul class="recentes">${itens}</ul><!-- HM:END -->`];

test('atualidade: item novo em "Recentes", no catálogo e na página inicial, não envelhece o relatório', () => {
  const d = historico('src/a.html', recentes(item('a', 'Vídeo · 5 min')), inicial('<li><a href="/a">A</a></li>'), 'REPORT.md',
    recentes(item('b', 'Página · 4 min')), inicial('<li><a href="/b">B</a></li>'));
  assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 2);
});

test('atualidade: estrutura de "Recentes" e o resto do bloco continuam reprovando', () => {
  const cat = recentes(item('a', 'x'));
  const ini = inicial('<li><a href="/a">A</a></li>');
  for (const depois of [recentes(item('a', 'x', 'div')), recentes(item('a', 'x'), item('b', 'x')), inicial('<li><b>A</b></li>'), inicial('<li><a href="/a">A</a></li>', 'Oi')]) {
    const d = historico('src/a.html', cat, ini, 'REPORT.md', depois);
    assert.equal(reavaliarAtualidade(FRESH, gitDe(d)).descontar, 0, depois[1]);
  }
});

test('atualidade: clone raso informa NÃO VERIFICADA', () => {
  const d = historico('REPORT.md', 'src/a.html');
  const raso = mkdtempSync(join(tmpdir(), 'raso-'));
  temp.push(raso);
  assert.equal(spawnSync('git', ['clone', '-q', '--depth', '1', `file://${d}`, raso]).status, 0);
  assert.match(reavaliarAtualidade('', gitDe(raso)).aviso, /NÃO VERIFICADA/);
});
