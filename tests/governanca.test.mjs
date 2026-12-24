/**
 * Governança agêntica — spec evolução v2.0, §4.2 (GOV-01 a GOV-07) e CA-01.
 *
 * As instruções que um agente lê precisam ser verdadeiras: caminho citado existe, comando
 * citado existe, nenhuma receita manda editar arquivo gerado nem dar push na main.
 * Documento histórico fica em docs/arquivo/ e não entra aqui.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ler = (p) => readFileSync(join(ROOT, p), 'utf8');
const skills = readdirSync(join(ROOT, '.claude/skills')).map((s) => `.claude/skills/${s}/SKILL.md`);
const agentes = readdirSync(join(ROOT, '.claude/agents')).map((a) => `.claude/agents/${a}`);

/** O que um agente lê antes de trabalhar. */
const INSTRUCOES = [
  'AGENTS.md', 'README.md', 'ECOSYSTEM.md', '.antigravity/rules.md',
  'docs/README.md', 'docs/ARTEFATOS-GERADOS.md', 'docs/specs/PAGE_SPEC_TEMPLATE.md',
  ...skills, ...agentes,
];

const pacote = JSON.parse(ler('package.json'));
/** Citado antes de existir: a spec que o prevê precisa citá-lo também. Tire daqui quando o arquivo nascer. */
const PLANEJADOS = {
  'public/cases.json': 'docs/specs/fde/SDD-FDE.md',
  'scripts/gen-cases.mjs': 'docs/specs/fde/PLANO.md',
};
const RAIZES = /^(src|scripts|docs|tests|public|specs|infra|content|knowledge|\.github|\.claude|\.agents|\.ai)\//;

test('todo link relativo das instruções aponta para um arquivo que existe', () => {
  const quebrados = [];
  for (const doc of INSTRUCOES) {
    for (const [, alvo] of ler(doc).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(alvo) || /[<{*]/.test(alvo)) continue;
      const caminho = decodeURI(alvo.split('#')[0]);
      if (alvo.startsWith('file:') || !existsSync(join(ROOT, dirname(doc), caminho))) quebrados.push(`${doc} → ${alvo}`);
    }
  }
  assert.deepEqual(quebrados, []);
});

test('todo caminho citado entre crases nas instruções existe', () => {
  const quebrados = [];
  for (const doc of INSTRUCOES) {
    // Rótulo de link fica fora: o destino dele já foi conferido no teste acima.
    for (const [, trecho] of ler(doc).replace(/\[`[^`\n]+`\]\(/g, '(').matchAll(/`([^`\n]+)`/g)) {
      for (const palavra of trecho.split(/\s+/)) {
        const caminho = normalize(palavra.replace(/[),;]+$/, '').replace(/:\d+(-\d+)?$/, ''));
        // Modelo (<slug>, *, {a,b}, …) descreve uma família de arquivos, não um arquivo.
        if (!RAIZES.test(caminho) || /[<>*{}$…#[\]]/.test(caminho)) continue;
        if (caminho in PLANEJADOS) {
          assert.ok(ler(PLANEJADOS[caminho]).includes(caminho.split('/').pop()), `${caminho}: a spec não o prevê`);
          assert.ok(!existsSync(join(ROOT, caminho)), `${caminho} já existe: tire de PLANEJADOS`);
        } else if (!existsSync(join(ROOT, caminho))) quebrados.push(`${doc} → ${caminho}`);
      }
    }
  }
  assert.deepEqual(quebrados, []);
});

test('todo "npm run" citado nas instruções existe no package.json', () => {
  const ausentes = [];
  for (const doc of INSTRUCOES) {
    for (const [, nome] of ler(doc).matchAll(/npm run ([a-z][\w:-]*)/g)) {
      if (!pacote.scripts[nome]) ausentes.push(`${doc} → npm run ${nome}`);
    }
  }
  assert.deepEqual(ausentes, []);
});

test('nenhuma skill manda dar push na main, forçar push ou assinar com modelo fixo', () => {
  const proibido = /git push[^\n]*\bmain\b|push\*{0,2} (direto )?na `?main`?|--force\b(?!-)|Co-Authored-By: Claude/i;
  const achados = skills.flatMap((s) => ler(s).split('\n')
    .filter((l) => proibido.test(l) && !/\b(nunca|não)\b/i.test(l)).map((l) => `${s}: ${l.trim()}`));
  assert.deepEqual(achados, []);
});

test('new-page parte da spec aceita e dos comandos, não da edição do catálogo', () => {
  const s = ler('.claude/skills/new-page/SKILL.md');
  assert.match(s, /specs\/ecosystem\.nav\.yaml/);
  assert.match(s, /npm run nova-pagina[\s\S]*npm run gen\b/);
  assert.match(s, /\[i18n-sync\]/);
  assert.doesNotMatch(s, /(adicione|insira)[^\n]*<a [^\n]*card/i);
});

test('as ferramentas opcionais têm alternativa declarada no AGENTS.md', () => {
  const s = ler('AGENTS.md');
  const secao = s.match(/## Ferramentas opcionais[\s\S]*?(?=\n## )/)?.[0] ?? '';
  for (const f of ['okf', 'codegraph', 'graphicle', 'rtk']) assert.match(secao, new RegExp(f, 'i'), f);
});

test('o índice docs/README.md cita todo item de docs/ e de docs/specs/', () => {
  const indice = ler('docs/README.md');
  // Só o que está no Git: pasta local de trabalho não precisa de índice.
  const rastreados = execFileSync('git', ['ls-files', '-z', 'docs'], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean);
  const itens = new Set(rastreados.map((p) => {
    const partes = p.split('/').slice(1);
    return partes[0] === 'specs' ? partes.slice(0, 2).join('/') : partes[0];
  }));
  itens.delete('README.md');
  assert.deepEqual([...itens].filter((i) => !indice.includes(`](${i}`)), []);
});

test('knowledge/: todo conceito está no índice e tem os campos do OKF', () => {
  const indice = ler('knowledge/index.md');
  const problemas = [];
  for (const f of readdirSync(join(ROOT, 'knowledge')).filter((n) => n.endsWith('.md') && !['index.md', 'log.md'].includes(n))) {
    const cabeca = ler(`knowledge/${f}`).split(/^---$/m)[1] ?? '';
    if (!indice.includes(`](${f})`)) problemas.push(`${f}: fora do índice`);
    for (const campo of ['type', 'title', 'description', 'generated']) {
      if (!new RegExp(`^${campo}:`, 'm').test(cabeca)) problemas.push(`${f}: sem ${campo}`);
    }
  }
  assert.deepEqual(problemas, []);
});
