/**
 * Lista única de geradores (scripts/gerar.mjs) — spec evolução v2.0, §4.4 e CA-03.
 * O efeito (rodar duas vezes dá o mesmo resultado) é provado em tests/nova-pagina.test.mjs.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { GERADORES } from '../scripts/gerar.mjs';
import { PAGES } from '../scripts/seo/pages.mjs';
import { buildHead } from '../scripts/seo/lib.mjs';

const ler = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');
const scripts = GERADORES.map((g) => g.script);

test('todo gerador com --check está na lista, uma vez', () => {
  const comCheck = ['scripts', 'scripts/home', 'scripts/seo']
    .flatMap((d) => readdirSync(new URL(`../${d}/`, import.meta.url)).filter((f) => /^(gen|build)-.*\.mjs$/.test(f)).map((f) => `${d}/${f}`))
    .filter((f) => ler(f).includes("'--check'"));
  assert.ok(comCheck.length >= 14);
  assert.deepEqual(comCheck.filter((f) => !scripts.includes(f)), []);
  assert.equal(new Set(scripts).size, scripts.length);
  for (const s of scripts) assert.ok(ler(s).includes("'--check'"), `${s} não tem --check`);
});

test('cada gerador roda depois de quem ele depende', () => {
  for (const [i, g] of GERADORES.entries()) {
    for (const [dep, motivo] of Object.entries(g.antes ?? {})) {
      const j = scripts.indexOf(dep);
      assert.ok(j >= 0 && j < i, `${g.script} precisa de ${dep} antes: ${motivo}`);
    }
  }
});

test('o gate usa a mesma lista, e o inventário cita todos os geradores', () => {
  assert.match(ler('scripts/quality-gate.mjs'), /cmd: 'node scripts\/gerar\.mjs --check'/);
  const inventario = ler('docs/ARTEFATOS-GERADOS.md');
  assert.deepEqual(scripts.filter((s) => !inventario.includes(s.split('/').pop())), []);
});

test('o bloco AEO nunca liga o Analytics antes do consentimento negado', () => {
  // Página sem o script consent-default-inline próprio precisa trazê-lo dentro do bloco gerado.
  for (const p of PAGES) {
    const html = ler(`src/${p.slug}.html`);
    const negado = html.indexOf("gtag('consent', 'default'");
    const config = html.indexOf("gtag('config'");
    assert.ok(negado >= 0 && negado < config, `${p.slug}: consentimento padrão ausente ou depois do gtag config`);
    if (html.indexOf('<!-- AEO:START') < negado) assert.ok(buildHead(p).includes("gtag('consent', 'default'"), `${p.slug}: regenerar apagaria o consentimento`);
  }
});
