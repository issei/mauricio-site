#!/usr/bin/env node
/*
 * Hook PreToolUse — protege arquivos gerados/sensíveis de edição pelo agente.
 * Lê o payload do hook em stdin (JSON com tool_input.file_path) e sai com
 * código 2 (bloqueia a chamada e devolve a mensagem ao Claude) quando o
 * caminho casa com um padrão protegido. Caso contrário, sai 0 (permite).
 *
 * Configurado em .claude/settings.json (matcher Write|Edit|MultiEdit|NotebookEdit).
 * Node é usado em vez de shell para ser portável (Windows/macOS/Linux).
 *
 * Isto é um AUXÍLIO ao agente, não uma fronteira de segurança (spec evolução
 * v2.0, AUT-04/AUT-05): edição por shell, por outro agente ou pela API não
 * passa por aqui. Quem garante que um gerado não divergiu da fonte é o
 * `--check` de cada gerador no Quality Gate (scripts/quality-gate.mjs).
 *
 * Só entram aqui arquivos 100% gerados. Arquivo com trecho gerado entre
 * marcadores (ex.: src/catalogo.html, src/index.html) tem partes autorais e
 * NÃO é bloqueado — o --check do gerador confere só o bloco derivado.
 * Os geradores escrevem com fs.writeFileSync, sem passar pelo hook.
 * Inventário: docs/ARTEFATOS-GERADOS.md.
 */
import { readFileSync } from 'node:fs';

let raw = '';
try {
  raw = readFileSync(0, 'utf8');
} catch {
  process.exit(0); // sem stdin → não bloqueia
}

let data = {};
try {
  data = JSON.parse(raw || '{}');
} catch {
  process.exit(0);
}

const input = data.tool_input || {};
const filePath = input.file_path || input.notebook_path || input.path || '';
if (!filePath) process.exit(0);

// Caminho relativo ao repositório: o hook recebe caminho absoluto, e um repo
// clonado dentro de uma pasta chamada "public" não pode virar falso positivo.
const raiz = String(data.cwd || process.cwd()).replace(/\\/g, '/').replace(/\/$/, '');
let norm = String(filePath).replace(/\\/g, '/');
if (norm.startsWith(`${raiz}/`)) norm = norm.slice(raiz.length + 1);

const RULES = [
  {
    re: /(^|\/)package-lock\.json$/,
    msg: 'package-lock.json é gerenciado pelo npm. Rode `npm install` em vez de editá-lo à mão.',
  },
  {
    re: /(^|\/)dist\//,
    msg: 'dist/ é saída de build (vite build). Edite a fonte em src/, não o artefato gerado.',
  },
  {
    re: /(^|\/)(src|public)\/en\//,
    msg: 'src/en/ e public/en/ são o gêmeo em inglês, gerado pelo Argos (npm run i18n:sync ou o workflow i18n-sync com [i18n-sync] no commit). Corrija o português; o espelho é sobrescrito.',
  },
  {
    re: /(^|\/)public\/(llms\.txt|llms-full\.txt|feed\.xml|busca\/(pt|en)\.json|catalogo\.md|videos\.md|index\.md|curriculo\.md)$/,
    msg: 'Arquivo 100% gerado (gen-llms, gen-feed, gen-busca, gen-catalogo, gen-videos, gen-portfolio ou home/gen-home). Edite a fonte (cv.json, specs/ecosystem.nav.yaml, content/) e rode o gerador.',
  },
  {
    re: /(^|\/)(src|public)\/(videos|temas)\//,
    msg: 'src/videos/, src/temas/, public/videos/ e public/temas/ pertencem a scripts/gen-videos.mjs. Edite content/videos/<id>.md ou content/temas.yml e rode `node scripts/gen-videos.mjs`.',
  },
  {
    re: /(^|\/)src\/(videos|busca)\.html$/,
    msg: 'src/videos.html e src/busca.html são gerados (gen-videos, gen-busca). Edite a fonte e rode o gerador.',
  },
  {
    re: /(^|\/)src\/js\/apresentacao\/hub-data\.js$/,
    msg: 'hub-data.js é gerado por scripts/gen-hub-data.mjs. Edite a fonte e rode o gerador.',
  },
  {
    re: /(^|\/)\.env(\.[^/]*)?$/,
    msg: '.env contém segredos/credenciais — não deve ser editado pelo agente.',
  },
];

for (const rule of RULES) {
  if (rule.re.test(norm)) {
    console.error(`[guard] Edição bloqueada: ${filePath}\n${rule.msg}`);
    process.exit(2); // 2 = bloqueia a ferramenta e mostra stderr ao Claude
  }
}

// Gêmeo Markdown de página: gerado quando a página está em scripts/seo/pages.mjs.
const gemeo = /^public\/([a-z0-9-]+)\.md$/.exec(norm)?.[1];
if (gemeo) {
  let pages = '';
  try { pages = readFileSync(new URL('./seo/pages.mjs', import.meta.url), 'utf8'); } catch { /* sem a lista, não bloqueia */ }
  if (pages.includes(`slug: '${gemeo}'`)) {
    console.error(`[guard] Edição bloqueada: ${filePath}\npublic/${gemeo}.md é gerado por scripts/seo/build-aeo.mjs, a partir de src/${gemeo}.html e de scripts/seo/pages.mjs. Edite a fonte e rode npm run gen.`);
    process.exit(2);
  }
}

process.exit(0);
