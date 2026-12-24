// Guard de gerados (scripts/guard-protected-files.mjs) — spec evolução v2.0, AUT-04 / CA-03.
// O hook é auxílio ao agente; a garantia real é o --check dos geradores no gate (AUT-05).
// Aqui se testa o contrato do hook: 100% gerado → bloqueia (sai 2); autoral ou parcial → permite (sai 0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const guard = (file_path, extra = {}) =>
  spawnSync(process.execPath, ['scripts/guard-protected-files.mjs'], {
    cwd: ROOT,
    input: JSON.stringify({ cwd: ROOT, tool_input: { file_path, ...extra } }),
    encoding: 'utf8',
  });

const BLOQUEADOS = [
  'src/en/index.html', 'public/en/catalogo.md', 'public/llms.txt', 'public/llms-full.txt',
  'public/feed.xml', 'public/busca/pt.json', 'public/catalogo.md', 'public/videos.md', 'public/index.md',
  'src/videos/01-a-crise-cognitiva.html', 'src/temas/engenharia-agentica.html',
  'public/temas/dados-e-decisao.md', 'src/videos.html', 'src/busca.html',
  'public/devin.md', 'public/curriculo.md', 'src/js/apresentacao/hub-data.js', 'dist/index.html', 'package-lock.json', '.env.local',
];
const PERMITIDOS = [
  // autorais
  'public/cv-for-ai.md', 'public/auth.md', 'public/pagina-que-nao-existe.md', 'scripts/seo/pages.mjs',
  'src/rattle.html', 'public/cv.json', 'content/videos/abc.md', 'specs/ecosystem.nav.yaml', 'docs/x.md',
  // parciais (blocos entre marcadores): edição autoral permitida, o --check confere o bloco
  'src/catalogo.html', 'src/index.html', 'src/curriculo.html', 'src/devin.html',
];

for (const f of BLOQUEADOS) {
  test(`bloqueia gerado: ${f}`, () => {
    const r = guard(`${ROOT}/${f}`);
    assert.equal(r.status, 2, r.stderr);
    assert.match(r.stderr, /\[guard\] Edição bloqueada/);
  });
}
for (const f of PERMITIDOS) {
  test(`permite fonte autoral ou parcial: ${f}`, () => {
    assert.equal(guard(`${ROOT}/${f}`).status, 0);
  });
}

test('caminho relativo e separador do Windows também são reconhecidos', () => {
  assert.equal(guard('src\\en\\index.html').status, 2);
  assert.equal(guard('src/en/index.html').status, 2);
});

test('NotebookEdit (notebook_path) passa pelo mesmo crivo', () => {
  const r = spawnSync(process.execPath, ['scripts/guard-protected-files.mjs'], {
    cwd: ROOT, encoding: 'utf8',
    input: JSON.stringify({ cwd: ROOT, tool_input: { notebook_path: `${ROOT}/public/en/x.ipynb` } }),
  });
  assert.equal(r.status, 2);
});

test('repositório dentro de uma pasta "public" não vira falso positivo', () => {
  const r = spawnSync(process.execPath, [`${ROOT}/scripts/guard-protected-files.mjs`], {
    cwd: ROOT, encoding: 'utf8',
    input: JSON.stringify({ cwd: '/home/x/public/en/repo', tool_input: { file_path: '/home/x/public/en/repo/src/rattle.html' } }),
  });
  assert.equal(r.status, 0, r.stderr);
});

test('sem stdin ou JSON inválido não bloqueia', () => {
  const r = spawnSync(process.execPath, ['scripts/guard-protected-files.mjs'], { cwd: ROOT, input: 'xx', encoding: 'utf8' });
  assert.equal(r.status, 0);
});
