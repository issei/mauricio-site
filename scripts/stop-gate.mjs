#!/usr/bin/env node
/*
 * Hook Stop — validação leve por impacto antes de o agente encerrar o turno.
 * Spec evolução v2.0, AUT-01..03. É auxílio ao agente: não bloqueia publicação.
 *
 *   só documentação                → não roda nada
 *   src/ com páginas identificadas → gate dessas páginas (Chromium, sem build)
 *   src/ compartilhado             → gate com o Chromium inteiro (--leve)
 *   scripts, tests, content, specs, public, workflows → etapas estáticas, sem Playwright
 *
 * Contrato do hook (Claude Code): sair 2 bloqueia o encerramento e só o STDERR
 * chega ao agente. Por isso a saída do gate é capturada e o diagnóstico vai para
 * o stderr. Aviso sem bloqueio sai como {"systemMessage"} no stdout.
 *
 * Sem laço infinito: o mesmo conteúdo reprovado bloqueia uma vez por turno
 * (`stop_hook_active`); conteúdo já aprovado não roda de novo.
 */
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { documental, impressaoDigital, listarAlteracoes } from './gate/alteracoes.mjs';
import { diagnosticar, planejar } from './gate/stop-plano.mjs';

let evento = {};
try { evento = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { /* execução manual, sem stdin */ }

const avisar = (msg) => console.log(JSON.stringify({ systemMessage: `[stop-gate] ${msg}` }));
const bloquear = (msg) => {
  console.error(`[stop-gate] ${msg}`);
  process.exit(2);
};

let mudou;
try {
  mudou = listarAlteracoes();
} catch (e) {
  const msg = `não foi possível saber o que mudou, nada foi verificado. ${e.message}`;
  if (evento.stop_hook_active) { avisar(msg); process.exit(0); }
  bloquear(msg);
}

const relevantes = mudou.arquivos.filter((f) => !documental(f));
if (!relevantes.length) process.exit(0);

const estadoPath = spawnSync('git', ['rev-parse', '--git-path', 'stop-gate.json'], { encoding: 'utf8' }).stdout.trim();
let estado = {};
try { estado = JSON.parse(readFileSync(estadoPath, 'utf8')); } catch { /* primeira vez */ }
const gravar = (e) => { try { writeFileSync(estadoPath, JSON.stringify(e)); } catch { /* só cache */ } };

const digital = impressaoDigital(relevantes, mudou.base);
if (estado.aprovado === digital) process.exit(0);
if (evento.stop_hook_active && estado.reprovado === digital) {
  avisar('o gate continua reprovado e nada mudou desde o último diagnóstico. Encerrando com a falha pendente.');
  process.exit(0);
}

const slugs = readdirSync('src').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
const { args, perfil } = planejar(relevantes, slugs);
const r = spawnSync(process.execPath, ['scripts/quality-gate.mjs', '--no-build', '--i18n-local', ...args], {
  encoding: 'utf8', maxBuffer: 256 * 1024 * 1024,
});
const saida = `${r.stdout || ''}\n${r.stderr || ''}`;

if (r.status === 0) {
  gravar({ aprovado: digital });
  const pendente = saida.match(/^PENDENTE .*$/m)?.[0];
  if (pendente) avisar(pendente);
  process.exit(0);
}
gravar({ reprovado: digital });
bloquear(`gate reprovado (${perfil}).\n${r.error ? r.error.message : diagnosticar(saida)}\n` +
  `Reproduzir: npm run gate -- --no-build ${args.join(' ')}`.trimEnd());
