#!/usr/bin/env node
/*
 * Artefato de release — spec evolução v2.0, DEP-01, DEP-02, DEP-08, DEP-10.
 *
 *   node scripts/deploy/artefato.mjs gerar     --dist dist --sha <sha> --manifesto manifesto.txt
 *       grava dist/release.json (identificação pública) e a lista de arquivos da release
 *   node scripts/deploy/artefato.mjs verificar --dist dist --sha <sha>
 *       integridade mínima e segredos expostos; sai 1 com a causa
 *
 * Não é teste de qualidade: regressão de conteúdo, a11y e UI é do Quality Gate, que
 * roda à parte e não segura a publicação (decisão D3).
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

export const ESSENCIAIS = [
  'index.html', '404.html', 'catalogo.html', 'videos.html', 'curriculo.html', 'en/index.html',
  'index.md', 'llms.txt', 'cv.json', 'feed.xml', 'sitemap.xml', 'robots.txt', '.well-known/api-catalog',
];
const MIN_HTML = 100;

const SEGREDOS = [
  ['chave de acesso AWS', /\b(?:AKIA|ASIA)(?!IOSFODNN7EXAMPLE)[0-9A-Z]{16}\b/],
  ['chave privada', /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----\s*[A-Za-z0-9+/=]{40}/],
  ['token do GitHub', /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60,})/],
  ['chave de API do Google', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['segredo OAuth do Google', /\bGOCSPX-[0-9A-Za-z_-]{28}/],
  ['chave da Anthropic', /\bsk-ant-[A-Za-z0-9_-]{30,}/],
  ['token do Slack', /\bxox[abprs]-[0-9A-Za-z-]{20,}/],
];
const TEXTO = /\.(html|css|js|mjs|json|jsonld|md|txt|xml|svg|yml|yaml|map|webmanifest)$|\/[^./]+$/i;

export function listar(dir) {
  return readdirSync(dir, { recursive: true })
    .map((f) => join(dir, String(f)))
    .filter((f) => statSync(f).isFile())
    .map((f) => relative(dir, f).replace(/\\/g, '/'))
    .sort();
}

/** @returns {string[]} problemas; vazio = pode publicar */
export function verificar(dist, sha) {
  if (!existsSync(dist)) return [`${dist}/ não existe`];
  const arquivos = listar(dist);
  const tem = new Set(arquivos);
  const p = ESSENCIAIS.filter((f) => !tem.has(f)).map((f) => `entrada essencial ausente: ${f}`);
  for (const f of ESSENCIAIS) if (tem.has(f) && statSync(join(dist, f)).size === 0) p.push(`entrada essencial vazia: ${f}`);
  const html = arquivos.filter((f) => f.endsWith('.html')).length;
  if (html < MIN_HTML) p.push(`só ${html} páginas HTML no artefato (mínimo ${MIN_HTML})`);
  for (const f of arquivos) {
    if (f.startsWith('static/')) p.push(`static/ é mantido à mão no S3 e não pode vir do build: ${f}`);
    if (/(^|\/)(\.env(\..*)?|\.git|.*\.pem|credentials)$/.test(f)) p.push(`arquivo proibido: ${f}`);
    if (!TEXTO.test(`/${f}`)) continue;
    const texto = readFileSync(join(dist, f), 'utf8');
    // Só o tipo e o arquivo: o log do Actions é público.
    for (const [tipo, re] of SEGREDOS) if (re.test(texto)) p.push(`possível segredo (${tipo}) em ${f}`);
  }
  if (sha) {
    let lido = null;
    try { lido = JSON.parse(readFileSync(join(dist, 'release.json'), 'utf8')).sha; } catch { /* ausente */ }
    if (lido !== sha) p.push(`release.json identifica ${lido || 'nada'}, esperado ${sha}`);
  }
  return p;
}

function main([acao, ...resto]) {
  const o = {};
  for (let i = 0; i < resto.length; i += 2) o[resto[i].slice(2)] = resto[i + 1];
  if (!o.dist || !o.sha || !['gerar', 'verificar'].includes(acao)) {
    console.error('uso: artefato.mjs gerar|verificar --dist <dir> --sha <sha> [--manifesto <arquivo>]');
    process.exit(2);
  }
  if (acao === 'gerar') {
    writeFileSync(join(o.dist, 'release.json'), `${JSON.stringify({ sha: o.sha, construido_em: new Date().toISOString() })}\n`);
    const lista = listar(o.dist);
    if (o.manifesto) writeFileSync(o.manifesto, `${lista.join('\n')}\n`);
    console.log(`✓ release ${o.sha.slice(0, 7)}: ${lista.length} arquivos`);
    return;
  }
  const problemas = verificar(o.dist, o.sha);
  for (const x of problemas) console.error(`::error::${x}`);
  if (problemas.length) process.exit(1);
  console.log('✓ artefato íntegro: entradas essenciais, identificação e segredos conferidos');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
