#!/usr/bin/env node
/*
 * Smoke pós-publicação — spec evolução v2.0, DEP-11. Leva segundos.
 * Confere disponibilidade, roteamento da CloudFront Function e a release no ar.
 *   node scripts/deploy/smoke.mjs --url https://mauricio.issei.com.br --sha <sha>
 * Falha → job vermelho. Não reverte sozinho: a decisão de rollback é do autor (§5.6).
 */
import { pathToFileURL } from 'node:url';

export const CASOS = [
  { caminho: '/', tipo: /^text\/html/ },
  { caminho: '/catalogo', tipo: /^text\/html/, porque: 'roteamento: página sem extensão' },
  { caminho: '/videos', tipo: /^text\/html/ },
  { caminho: '/en', tipo: /^text\/html/ },
  { caminho: '/curriculo', accept: 'text/markdown', tipo: /^text\/markdown/, porque: 'negociação de Markdown' },
  { caminho: '/llms.txt', tipo: /^text\/plain/ },
  { caminho: '/feed.xml', tipo: /^application\/rss\+xml/ },
  { caminho: '/.well-known/api-catalog', tipo: /^application\/(linkset\+)?json/ },
];

export async function testar(base, sha, buscar = fetch) {
  const falhas = [];
  const get = async (c) => {
    try {
      const r = await buscar(base + c.caminho, { headers: { accept: c.accept || '*/*' }, signal: AbortSignal.timeout(10_000) });
      const corpo = await r.text();
      return { status: r.status, tipo: r.headers.get('content-type') || '', corpo };
    } catch (e) { return { erro: e.name === 'TimeoutError' ? 'sem resposta em 10 s' : e.message }; }
  };
  await Promise.all(CASOS.map(async (c) => {
    const r = await get(c);
    const nome = `${c.caminho}${c.porque ? ` (${c.porque})` : ''}`;
    if (r.erro) falhas.push(`${nome}: ${r.erro}`);
    else if (r.status !== 200) falhas.push(`${nome}: HTTP ${r.status}`);
    else if (!c.tipo.test(r.tipo)) falhas.push(`${nome}: Content-Type ${r.tipo || 'ausente'}`);
    else if (!r.corpo.trim()) falhas.push(`${nome}: corpo vazio`);
  }));
  const rel = await get({ caminho: '/release.json' });
  let noAr = null;
  try { noAr = JSON.parse(rel.corpo).sha; } catch { /* ausente */ }
  if (noAr !== sha) falhas.push(`/release.json: no ar ${noAr || rel.erro || `HTTP ${rel.status}`}, esperado ${sha}`);
  return falhas;
}

async function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 2) o[argv[i].slice(2)] = argv[i + 1];
  let falhas = [];
  for (let t = 1; t <= 3; t++) {
    falhas = await testar(o.url, o.sha);
    if (!falhas.length) { console.log(`✓ smoke: ${CASOS.length + 1} verificações, release ${o.sha.slice(0, 7)} no ar`); return; }
    if (t < 3) await new Promise((ok) => setTimeout(ok, 5000));
  }
  for (const f of falhas) console.error(`::error::smoke: ${f}`);
  process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
