#!/usr/bin/env node
// Classificação de risco por caminho — spec evolução v2.0, §5.2.
// É uma primeira leitura: conteúdo sensível em arquivo comum também é R3, e isso só a
// revisão vê. Uso: git diff --name-only main... | node scripts/gate/risco.mjs
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const R3 = [
  [/^infra\/(?!cloudfront-functions\/)/, 'infraestrutura AWS'],
  [/(^|\/)[^/]*(iam|trust-policy|bucket-policy)[^/]*\.(json|sh|ya?ml|tf)$/i, 'permissão ou política'],
  [/^scripts\/setup-dns/, 'DNS'],
  [/(^|\/)\.env(\..*)?$|\.(pem|key|p12)$/, 'possível credencial'],
];
const R2 = [
  [/^\.github\/workflows\//, 'workflow'],
  [/^infra\/cloudfront-functions\//, 'função de borda (roteamento)'],
  [/^scripts\/deploy\//, 'caminho de publicação'],
  [/^package(-lock)?\.json$/, 'dependências'],
  [/^vite\.config\./, 'build'],
  [/^scripts\/guard-|^\.claude\/settings/, 'guardrail do agente'],
];

export function classificar(arquivos) {
  const casar = (regras) => arquivos.flatMap((f) => {
    const r = regras.find(([re]) => re.test(f));
    return r ? [{ arquivo: f, motivo: r[1] }] : [];
  });
  const r3 = casar(R3);
  const r2 = casar(R2).filter((x) => !r3.some((y) => y.arquivo === x.arquivo));
  return { classe: r3.length ? 'R3' : r2.length ? 'R2' : 'R1', r2, r3 };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { classe, r2, r3 } = classificar(readFileSync(0, 'utf8').split('\n').filter(Boolean));
  const texto = { R1: 'mudança reversível', R2: 'mudança operacional', R3: 'mudança sensível: exige autorização explícita' };
  console.log(`### Risco pelos caminhos: ${classe} (${texto[classe]})`);
  for (const x of [...r3.map((y) => ({ ...y, c: 'R3' })), ...r2.map((y) => ({ ...y, c: 'R2' }))]) console.log(`- ${x.c} · \`${x.arquivo}\`: ${x.motivo}`);
}
