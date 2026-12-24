/**
 * Página nova e geração de ponta a ponta — spec evolução v2.0, §4.4 e CA-03.
 *
 * O piloto roda em uma cópia descartável do repositório: nada fictício entra em src/.
 * Prova três coisas: a página nasce só da spec aceita; `gen` rodado de novo não muda nada;
 * os testes que antes tinham número fixo passam sem edição.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SLUG = 'piloto-descartavel';
const SPEC = `docs/specs/pages/${SLUG}/SPEC.md`;
let copia;

const node = (...a) => spawnSync(process.execPath, a, { cwd: copia, encoding: 'utf8', env: { ...process.env, NODE_TEST_CONTEXT: undefined } });
const novaPagina = () => node('scripts/nova-pagina.mjs', SLUG, '--sem-og');
const ler = (rel) => readFileSync(join(copia, rel), 'utf8');

const PASTAS = ['src', 'public', 'specs', 'content', 'scripts', 'docs', 'assets-fonte'];
function retrato() {
  const h = {};
  for (const p of PASTAS) {
    for (const f of readdirSync(join(copia, p), { recursive: true, withFileTypes: true })) {
      if (f.isFile()) { const c = join(f.parentPath ?? f.path, f.name); h[c.slice(copia.length + 1)] = createHash('sha1').update(readFileSync(c)).digest('hex'); }
    }
  }
  return h;
}
const diferencas = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => a[k] !== b[k]).sort();

const DADOS = {
  prefixo: 'zq', titulo: 'Página piloto do gerador', h1: 'Página piloto: "aspas" & sinais',
  descricao: 'Página descartável que prova o fluxo da spec aceita até os artefatos gerados.',
  menu: 'Prova do fluxo de página nova.', cartao: 'Uma página que só existe dentro do teste.',
  assunto: 'Teste', formato: 'Artigo', pilar: 'p2', natureza: 'experimento', temas: '[engenharia-agentica]', publicado_em: '2026-12-24',
};
function preencherSpec(status, dados = DADOS) {
  let s = ler(SPEC).replace(/^status: \S+/m, `status: ${status}`);
  for (const [k, v] of Object.entries(dados)) s = s.replace(new RegExp(`^( {2}${k}: +)(""|\\[\\]|.*?)( +#.*)?$`, 'm'), (_, a, __, c = '') => a + (k === 'temas' ? v : JSON.stringify(v)) + c);
  writeFileSync(join(copia, SPEC), s);
}

before(() => {
  copia = mkdtempSync(join(tmpdir(), 'nova-pagina-'));
  for (const p of [...PASTAS, 'tests']) cpSync(join(ROOT, p), join(copia, p), { recursive: true });
  cpSync(join(ROOT, 'package.json'), join(copia, 'package.json'));
  symlinkSync(join(ROOT, 'node_modules'), join(copia, 'node_modules'), 'junction');
});
after(() => rmSync(copia, { recursive: true, force: true }));

test('nenhuma página do site ficou com aviso de texto por escrever', () => {
  const pendentes = readdirSync(join(ROOT, 'src')).filter((f) => f.endsWith('.html') && readFileSync(join(ROOT, 'src', f), 'utf8').includes('[ESCREVER'));
  assert.deepEqual(pendentes, []);
});

test('o fluxo inteiro, na cópia descartável', async (t) => {
  const inicio = retrato();

  await t.test('sem spec: cria só a spec', () => {
    const r = novaPagina();
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(diferencas(inicio, retrato()), [SPEC]);
    assert.ok(!ler(SPEC).includes('<slug>'));
  });

  await t.test('spec sem aceite, incompleta ou inválida: recusa e não grava nada', () => {
    const casos = [
      ['proposta', DADOS, /spec aceita pelo Issei/],
      ['aceita', { ...DADOS, descricao: 'curta' }, /descricao: 5 caracteres/],
      ['aceita', { ...DADOS, prefixo: 'ra' }, /já é usado em src\/rattle/],
      ['aceita', { ...DADOS, natureza: 'inventada' }, /natureza inválida/],
      ['aceita', { ...DADOS, temas: '[tema-que-nao-existe]' }, /tema desconhecido/],
      ['aceita', { ...DADOS, publicado_em: '' }, /publicado_em: falta preencher/],
    ];
    for (const [status, dados, erro] of casos) {
      preencherSpec(status, dados);
      const antes = retrato();
      const r = novaPagina();
      assert.equal(r.status, 1, `${status} ${erro}`);
      assert.match(r.stderr, erro);
      assert.deepEqual(diferencas(antes, retrato()), []);
    }
  });

  await t.test('spec aceita: cria a página e todos os derivados ficam em dia', () => {
    preencherSpec('aceita');
    const r = novaPagina();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    const html = ler(`src/${SLUG}.html`);
    assert.ok(html.includes('Página piloto: &quot;aspas&quot; &amp; sinais</h1>'));
    assert.match(html, /Natureza: Experimento/);
    assert.match(html, /<!-- AEO:START/);
    assert.match(html, /class="sh"/);
    assert.match(html, /id="cont-label"/);
    assert.ok(!html.includes('{{'));
    for (const f of ['src/catalogo.html', 'public/catalogo.md', 'public/llms.txt', 'public/busca/pt.json', 'src/temas/engenharia-agentica.html', `public/${SLUG}.md`]) {
      assert.ok(ler(f).includes(f.endsWith(`${SLUG}.md`) ? 'Página piloto' : SLUG), `${f} não cita a página`);
    }
    // Só acrescenta: nenhuma outra página autoral muda fora dos blocos gerados.
    const yaml = ler('specs/ecosystem.nav.yaml');
    const antigas = readFileSync(join(ROOT, 'specs/ecosystem.nav.yaml'), 'utf8').split('\n').filter((l) => l.startsWith('#') || l.startsWith('  #'));
    for (const l of antigas) assert.ok(yaml.includes(l), `comentário perdido: ${l}`);
  });

  await t.test('gen de novo não muda nenhum arquivo (idempotência)', () => {
    const antes = retrato();
    const r = node('scripts/gerar.mjs');
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.deepEqual(diferencas(antes, retrato()), []);
  });

  await t.test('os invariantes do catálogo passam sem editar teste', () => {
    const r = node('--test', ...['ecosystem.schema', 'catalogo.gen', 'natureza.gen', 'continuacao.gen', 'site-header.gen'].map((f) => `tests/${f}.test.mjs`));
    assert.equal(r.status, 0, r.stdout.split('\n').filter((l) => /^\s*not ok|error:/.test(l)).join('\n'));
    const a = node('scripts/audit-site.mjs', '--json');
    const doPiloto = JSON.parse(a.stdout).erros.filter((e) => JSON.stringify(e).includes(SLUG));
    assert.deepEqual(doPiloto, []);
  });

  await t.test('rodar outra vez não sobrescreve', () => {
    const antes = retrato();
    const r = novaPagina();
    assert.equal(r.status, 1);
    assert.match(r.stderr, /já existe/);
    assert.deepEqual(diferencas(antes, retrato()), []);
  });

  await t.test('gen:check acusa derivado editado à mão, e o erro diz qual', () => {
    const alvo = join(copia, 'public/devin.md');
    assert.ok(existsSync(alvo));
    writeFileSync(alvo, `${readFileSync(alvo, 'utf8')}\nedição manual\n`);
    const r = node('scripts/gerar.mjs', '--check');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /public\/devin\.md/);
  });
});
