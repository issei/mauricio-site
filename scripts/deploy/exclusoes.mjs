#!/usr/bin/env node
/*
 * Quais objetos do bucket o deploy pode apagar — spec evolução v2.0, DEP-05 e §5.5.
 *
 * Só se apaga o que dá para recriar: objeto que a release anterior publicou (está no
 * manifesto dela, logo sai de um build do Git) ou arquivo com hash do Vite em assets/.
 * O resto pode ter sido enviado à mão e não ter cópia: fica no bucket e é relatado.
 * Volume fora do comum também não é apagado; a publicação segue sem a exclusão.
 *
 * stdin: saída de `aws s3 sync --dryrun --delete`
 *   node scripts/deploy/exclusoes.mjs --bucket <b> --manifesto <arq> --saida <dir> [--limite 40] [--permitir true]
 * Grava <dir>/apagar-N.json no formato do `aws s3api delete-objects` (até 1000 chaves cada).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ASSET_VITE = /^assets\/.+-[\w-]{8}\.(js|css|woff2?|png|jpe?g|svg|webp|avif|gif)$/;

export function candidatos(dryrun, bucket) {
  const prefixo = `(dryrun) delete: s3://${bucket}/`;
  return dryrun.split(/\r?\n/).filter((l) => l.startsWith(prefixo)).map((l) => l.slice(prefixo.length));
}

/**
 * @param {string[]} chaves candidatas à exclusão
 * @param {Set<string>|null} manifesto arquivos da release anterior; null = desconhecido
 */
export function decidir(chaves, manifesto, { limite = 40, permitir = false } = {}) {
  const protegidos = chaves.filter((k) => k.startsWith('static/'));
  if (protegidos.length) return { erro: `plano de exclusão alcança static/ (${protegidos.length} objeto(s))`, apagar: [], manter: chaves };
  const recriavel = (k) => ASSET_VITE.test(k) || !!manifesto?.has(k);
  const apagar = chaves.filter(recriavel);
  const manter = chaves.filter((k) => !recriavel(k));
  // Assets com hash trocam a cada build: não contam para o volume anômalo.
  const paginas = apagar.filter((k) => !ASSET_VITE.test(k));
  if (paginas.length > limite && !permitir) {
    return { apagar: apagar.filter((k) => ASSET_VITE.test(k)), manter: [...manter, ...paginas], anomalo: paginas.length };
  }
  return { apagar, manter };
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 2) o[argv[i].slice(2)] = argv[i + 1];
  const manifesto = o.manifesto && existsSync(o.manifesto)
    ? new Set(readFileSync(o.manifesto, 'utf8').split('\n').filter(Boolean)) : null;
  const limite = Number(o.limite || 40);
  const r = decidir(candidatos(readFileSync(0, 'utf8'), o.bucket), manifesto, { limite, permitir: o.permitir === 'true' });
  if (r.erro) { console.error(`::error::${r.erro}. Nada foi apagado.`); process.exit(1); }
  mkdirSync(o.saida, { recursive: true });
  for (let i = 0; i * 1000 < r.apagar.length; i++) {
    const Objects = r.apagar.slice(i * 1000, (i + 1) * 1000).map((Key) => ({ Key }));
    writeFileSync(join(o.saida, `apagar-${i}.json`), JSON.stringify({ Objects, Quiet: true }));
  }
  if (!manifesto) console.log('::warning::Sem manifesto da release anterior: só assets com hash serão apagados.');
  if (r.anomalo) console.log(`::warning::${r.anomalo} páginas ou arquivos sairiam do site (limite ${limite}). Mantidos. Confira e, se for intencional, rode o deploy manual com "permitir_exclusoes".`);
  if (r.manter.length) console.log(`::warning::${r.manter.length} objeto(s) fora do build mantidos no bucket. Lista no log deste passo.`);
  for (const k of r.manter) console.log(`  mantido: ${k}`);
  for (const k of r.apagar) console.log(`  a apagar: ${k}`);
  console.log(`exclusões: ${r.apagar.length} · mantidos: ${r.manter.length}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
