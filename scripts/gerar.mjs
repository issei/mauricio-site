#!/usr/bin/env node
/*
 * Todos os geradores de conteúdo, em um comando — spec evolução v2.0, §4.4 (RF-AUT, CA-03).
 *
 *   npm run gen          grava, na ordem abaixo, e confere o resultado no fim
 *   npm run gen:check    não grava; lista TODOS os artefatos fora de sincronia
 *
 * Esta lista é a fonte única da ordem: o Quality Gate e a página nova (scripts/nova-pagina.mjs)
 * usam a mesma. Inventário dos arquivos: docs/ARTEFATOS-GERADOS.md.
 *
 * A ordem vem do que cada gerador lê e grava. `antes` cita quem precisa ter rodado e por quê;
 * tests/gerar.test.mjs confere a ordem e que nenhum gerador com --check ficou de fora.
 *
 * Fora daqui, de propósito: tradução (npm run i18n:sync, só com o Argos) e imagens de
 * compartilhamento (scripts/seo/gen-og.mjs, que abre um navegador).
 */
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** { script, antes: { script: motivo } } na ordem de execução. */
export const GERADORES = [
  { script: 'scripts/gen-imagens.mjs' },
  { script: 'scripts/gen-hero-counter.mjs' },
  { script: 'scripts/gen-editorial.mjs' },
  { script: 'scripts/gen-natureza.mjs' },
  { script: 'scripts/gen-continuacao.mjs' },
  { script: 'scripts/gen-portfolio.mjs', antes: { 'scripts/gen-imagens.mjs': 'usa as imagens dos selos' } },
  { script: 'scripts/home/gen-home.mjs', antes: { 'scripts/gen-imagens.mjs': 'usa o retrato e as capas' } },
  { script: 'scripts/gen-cabecalho.mjs' },
  { script: 'scripts/seo/build-aeo.mjs', antes: {
    'scripts/gen-editorial.mjs': 'o gêmeo .md sai do <main>',
    'scripts/gen-natureza.mjs': 'o gêmeo .md sai do <main>',
    'scripts/gen-continuacao.mjs': 'o gêmeo .md sai do <main>',
  } },
  { script: 'scripts/optimize-critical-path.mjs' },
  // O tempo de leitura do hub conta todo o texto visível, inclusive cabeçalho e resumo AEO.
  { script: 'scripts/gen-hub-data.mjs', antes: {
    'scripts/gen-natureza.mjs': 'conta o texto visível',
    'scripts/gen-continuacao.mjs': 'conta o texto visível',
    'scripts/gen-cabecalho.mjs': 'conta o texto visível',
    'scripts/seo/build-aeo.mjs': 'conta o texto visível',
  } },
  { script: 'scripts/gen-catalogo.mjs', antes: { 'scripts/seo/build-aeo.mjs': 'regrava o feed, que lê a data no JSON-LD' } },
  { script: 'scripts/gen-videos.mjs', antes: { 'scripts/seo/build-aeo.mjs': 'regrava o feed, que lê a data no JSON-LD' } },
  { script: 'scripts/gen-busca.mjs', antes: { 'scripts/gen-videos.mjs': 'indexa as páginas de vídeo e de tema' } },
  { script: 'scripts/gen-feed.mjs', antes: { 'scripts/seo/build-aeo.mjs': 'lê a data no JSON-LD' } },
  { script: 'scripts/gen-llms.mjs', antes: { 'scripts/gen-catalogo.mjs': 'copia public/catalogo.md' } },
];

function rodar(script, args) {
  return new Promise((ok) => {
    const filho = spawn(process.execPath, [script, ...args], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
    let saida = '';
    filho.stdout.on('data', (d) => { saida += d; });
    filho.stderr.on('data', (d) => { saida += d; });
    filho.on('close', (code) => ok({ script, code: code ?? 1, saida: saida.trimEnd() }));
  });
}

/** Roda todos os --check, quatro por vez, e devolve os que falharam. */
async function conferir() {
  const fila = [...GERADORES];
  const falhas = [];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let g = fila.shift(); g; g = fila.shift()) {
      const r = await rodar(g.script, ['--check']);
      if (r.code) falhas.push(r);
    }
  }));
  return falhas;
}

async function main() {
  if (!process.argv.includes('--check')) {
    for (const [i, g] of GERADORES.entries()) {
      const r = await rodar(g.script, []);
      if (r.saida) console.log(r.saida);
      if (r.code) {
        console.error(`\n✗ [gen] parou na etapa ${i + 1} de ${GERADORES.length}: ${g.script} (exit ${r.code}). As seguintes não rodaram.`);
        process.exit(1);
      }
    }
  }
  const falhas = await conferir();
  for (const f of falhas) console.error(`── ${f.script} ──\n${f.saida}`);
  if (falhas.length) {
    console.error(`\n✗ [gen] ${falhas.length} de ${GERADORES.length} geradores fora de sincronia. Rode: npm run gen`);
    process.exit(1);
  }
  console.log(`✓ [gen] ${GERADORES.length} geradores em sincronia`);
  if (!process.argv.includes('--check')) console.log('  Mudou texto em português? O espelho /en/ sai depois, com npm run i18n:sync ou [i18n-sync] no commit (AGENTS.md, seção 5).');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
