#!/usr/bin/env node
// Espelhos /en/ na validação LOCAL (hook Stop). Spec evolução v2.0, AUT-03.
// Espelho velho reprova quando esta máquina pode traduzir. Sem o Argos, é declarado
// PENDENTE e sai 0: o agente não tem como resolver aqui. O CI continua cobrando.
import { spawnSync } from 'node:child_process';
import { resolvePython } from '../i18n/resolve-python.mjs';

const r = spawnSync(process.execPath, ['scripts/sync-i18n.mjs', '--check'], { encoding: 'utf8' });
process.stdout.write(`${r.stdout || ''}${r.stderr || ''}`);
if (r.status === 0) process.exit(0);

const argos = spawnSync(resolvePython(), ['-c',
  'import importlib.util,sys; sys.exit(0 if importlib.util.find_spec("argostranslate") else 1)']);
if (argos.status === 0) {
  console.error('✗ espelhos /en/ velhos. Rode `npm run i18n:sync`.');
  process.exit(1);
}
console.log('PENDENTE i18n: espelhos /en/ velhos e o Argos não está nesta máquina. ' +
  'Faça push com [i18n-sync] na mensagem do commit (workflow i18n-sync.yml).');
