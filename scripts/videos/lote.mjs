#!/usr/bin/env node
/*
 * Lotes autônomos de artigos de vídeo — SDD-fase-2 §11.
 *
 *   node scripts/videos/lote.mjs fila [n]                 próximos n vídeos (padrão 5), por visualizações
 *   node scripts/videos/lote.mjs selar <id> <relatorio>   grava <id>.validacao.json com o hash do texto revisado
 *   node scripts/videos/lote.mjs merge <pr> [--so-conferir]  confere tudo e só então faz o merge
 *   node scripts/videos/lote.mjs no-ar <sha> <id...>      espera o deploy e o gate da main e confere as páginas
 *
 * O merge é a única escrita fora do disco. Só aceita PR de lote: arquivos de vídeo e gerados,
 * gate verde no commit exato, branch em dia com a main e relatório dos dois revisores para
 * cada artigo publicado. Mudou uma vírgula depois da revisão, o hash não bate e o merge para.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadContent, parseFrontmatter } from '../gen-videos.mjs';
import { classificar } from '../gate/risco.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = join(ROOT, 'content', 'videos');
const REPO = 'issei/mauricio-site';
const SITE = 'https://mauricio.issei.com.br';
export const REVISADO_POR = 'processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei';

/** Tudo o que um lote pode tocar: a fonte do vídeo e o que os geradores e o Argos regravam. */
// ponytail: src/index.html e src/catalogo.html passam inteiros; quem garante que só o bloco gerado mudou é o gen:check do gate.
const PERMITIDOS = [
  /^content\/videos\/[\w-]+\.(md|validacao\.json)$/,
  /^(src|public)\/(en\/)?(videos|temas)\/[\w-]+\.(html|md)$/,
  /^src\/(en\/)?(videos|catalogo|index)\.html$/,
  /^public\/(en\/)?(videos|catalogo|index)\.md$/,
  /^public\/(en\/)?(feed\.xml|llms-full\.txt|llms\.txt)$/,
  /^public\/busca\/(pt|en)\.json$/,
  /^scripts\/i18n\/i18n-manifest\.json$/,
  /^scripts\/videos\/sitemap-exclude\.json$/,
];

/** Hash do que os revisores leram: resumo, temas, fontes e corpo. Status e bloco youtube ficam fora. */
export function hashDoArtigo(texto) {
  const { data, body } = parseFrontmatter(texto.replace(/\r\n/g, '\n'));
  const lido = { resumo: data.resumo ?? '', temas: data.temas ?? [], fontes: (data.fontes ?? []).map(({ url, titulo, sustenta }) => ({ url, titulo, sustenta })), body };
  return createHash('sha256').update(JSON.stringify(lido)).digest('hex');
}

/** Problemas do relatório de um artigo. Lista vazia = validado. */
export function problemasDaValidacao(id, texto, relatorio) {
  const { data } = parseFrontmatter(texto.replace(/\r\n/g, '\n'));
  const p = [];
  if (data.revisado_por !== REVISADO_POR) p.push(`${id}: revisado_por não diz que a revisão foi automatizada`);
  if (!relatorio) return [...p, `${id}: sem relatório de validação`];
  if (relatorio.hash !== hashDoArtigo(texto)) p.push(`${id}: o texto mudou depois da revisão`);
  for (const r of ['transcricao', 'fontes']) {
    if (relatorio[r]?.veredito !== 'aprovado') p.push(`${id}: revisor de ${r} não aprovou`);
    if (relatorio[r]?.pendentes?.length) p.push(`${id}: revisor de ${r} deixou pendências`);
  }
  return p;
}

/** Problemas que impedem o merge. Função pura: os dados vêm de lerPr(). */
export function problemasDoMerge({ pr, arquivos, atras, checks, mainRuns, artigos }) {
  const p = [];
  if (pr.state !== 'OPEN' || pr.isDraft) p.push('PR não está aberto e pronto');
  if (pr.baseRefName !== 'main' || pr.isCrossRepository || !pr.headRefName.startsWith('claude/')) p.push('base ou branch inesperada');
  if (pr.mergeable !== 'MERGEABLE') p.push(`mergeable: ${pr.mergeable}`);
  if (atras !== 0) p.push(`branch ${atras} commit(s) atrás da main`);
  const fora = arquivos.filter((f) => !PERMITIDOS.some((re) => re.test(f)));
  if (fora.length) p.push(`fora do escopo de um lote: ${fora.slice(0, 5).join(', ')}`);
  const { classe } = classificar(arquivos);
  if (classe !== 'R1') p.push(`risco ${classe}`);
  if (!checks.some((c) => c.name === 'Quality Gate' && c.conclusion === 'success')) p.push('Quality Gate não está verde neste commit');
  const ruins = checks.filter((c) => c.status !== 'completed' || !['success', 'skipped', 'neutral'].includes(c.conclusion));
  if (ruins.length) p.push(`checks sem sucesso: ${ruins.map((c) => c.name).join(', ')}`);
  for (const w of ['deploy.yml', 'quality-gate.yml']) {
    if (mainRuns[w] !== 'success') p.push(`${w} da main: ${mainRuns[w] ?? 'sem execução'}`);
  }
  if (!artigos.length) p.push('nenhum artigo publicado no PR');
  for (const a of artigos) p.push(...problemasDaValidacao(a.id, a.texto, a.relatorio));
  return p;
}

// ── GitHub ──────────────────────────────────────────────────────────────────

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const api = (rota, ...resto) => JSON.parse(gh('api', `repos/${REPO}/${rota}`, ...resto));

/** Conclusão da última execução de cada workflow no commit. */
function runsDoCommit(sha) {
  const out = {};
  for (const w of ['deploy.yml', 'quality-gate.yml']) {
    const [r] = api(`actions/workflows/${w}/runs?head_sha=${sha}&branch=main&per_page=1`).workflow_runs;
    out[w] = r ? r.conclusion ?? r.status : null;
  }
  return out;
}

function arquivoNoCommit(caminho, sha) {
  try { return gh('api', '-H', 'Accept: application/vnd.github.raw', `repos/${REPO}/contents/${caminho}?ref=${sha}`); } catch { return null; }
}

function lerPr(n) {
  const pr = JSON.parse(gh('pr', 'view', n, '--repo', REPO, '--json', 'state,isDraft,baseRefName,headRefName,headRefOid,isCrossRepository,mergeable'));
  const sha = pr.headRefOid;
  const arquivos = api(`pulls/${n}/files?per_page=100`, '--paginate', '--slurp').flat().flatMap((f) => [f.filename, f.previous_filename].filter(Boolean));
  const checks = api(`commits/${sha}/check-runs?per_page=100`).check_runs;
  const main = api('commits/main').sha;
  const artigos = arquivos.filter((f) => /^content\/videos\/[\w-]+\.md$/.test(f)).flatMap((f) => {
    const texto = arquivoNoCommit(f, sha);
    if (!texto || parseFrontmatter(texto.replace(/\r\n/g, '\n')).data.status !== 'publicado') return [];
    const rel = arquivoNoCommit(f.replace(/\.md$/, '.validacao.json'), sha);
    return [{ id: f.slice('content/videos/'.length, -3), texto, relatorio: rel && JSON.parse(rel) }];
  });
  return { pr, arquivos, checks, atras: api(`compare/main...${sha}`).behind_by, mainRuns: runsDoCommit(main), artigos };
}

// ── Comandos ────────────────────────────────────────────────────────────────

function fila(n) {
  const { videos } = loadContent(join(ROOT, 'content'));
  const restam = videos.filter((v) => v.status === 'ficha' && v.transcricao?.length)
    .sort((a, b) => (Number(b.youtube.visualizacoes) || 0) - (Number(a.youtube.visualizacoes) || 0) || String(a.id).localeCompare(String(b.id)));
  console.log(`${restam.length} vídeo(s) sem artigo`);
  for (const v of restam.slice(0, n)) console.log(`${v.id}\t${v.youtube.visualizacoes}\t${v.youtube.duracao}\t${v.youtube.titulo}`);
}

function selar(id, caminho) {
  const texto = readFileSync(join(DIR, `${id}.md`), 'utf8');
  const relatorio = { ...JSON.parse(readFileSync(caminho, 'utf8')), hash: hashDoArtigo(texto) };
  const p = problemasDaValidacao(id, texto, relatorio);
  if (p.length) throw new Error(p.join('\n'));
  writeFileSync(join(DIR, `${id}.validacao.json`), `${JSON.stringify(relatorio, null, 2)}\n`);
  console.log(`✓ ${id} selado`);
}

function merge(n, soConferir) {
  const dados = lerPr(n);
  const p = problemasDoMerge(dados);
  if (p.length) throw new Error(`PR ${n} não pode entrar:\n- ${p.join('\n- ')}`);
  console.log(`✓ PR ${n}: ${dados.artigos.length} artigo(s), tudo conferido em ${dados.pr.headRefOid.slice(0, 8)}`);
  if (soConferir) return;
  gh('pr', 'merge', n, '--repo', REPO, '--merge', '--match-head-commit', dados.pr.headRefOid);
  console.log(`merge: ${JSON.parse(gh('pr', 'view', n, '--repo', REPO, '--json', 'mergeCommit')).mergeCommit.oid}`);
}

async function noAr(sha, ids) {
  const limite = Date.now() + 40 * 60_000;
  for (;;) {
    const r = runsDoCommit(sha);
    const ruim = Object.entries(r).find(([, c]) => ['failure', 'cancelled', 'timed_out', 'startup_failure', 'action_required'].includes(c));
    if (ruim) throw new Error(`${ruim[0]}: ${ruim[1]} em ${sha}`);
    if (Object.values(r).every((c) => c === 'success')) break;
    if (Date.now() > limite) throw new Error(`tempo esgotado: ${JSON.stringify(r)}`);
    await new Promise((ok) => setTimeout(ok, 20_000));
  }
  const falhas = [];
  const rel = await (await fetch(`${SITE}/release.json`)).json();
  if (rel.sha !== sha) falhas.push(`release.json: ${rel.sha}`);
  const { videos } = loadContent(join(ROOT, 'content'));
  for (const id of ids) {
    const v = videos.find((x) => x.id === id);
    for (const rota of [`/videos/${v.slug}`, `/en/videos/${v.slug}`]) {
      const r = await fetch(SITE + rota);
      const html = await r.text();
      if (r.status !== 200) falhas.push(`${rota}: HTTP ${r.status}`);
      else if (!/<meta name="robots" content="index, follow/.test(html) || !html.includes('class="artigo"')) falhas.push(`${rota}: sem artigo ou noindex`);
    }
  }
  if (falhas.length) throw new Error(falhas.join('\n'));
  console.log(`✓ no ar: release ${sha.slice(0, 7)}, ${ids.length} artigo(s) em PT e EN, gate completo da main verde`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cmd, ...a] = process.argv.slice(2);
  try {
    if (cmd === 'fila') fila(Number(a[0]) || 5);
    else if (cmd === 'selar' && a.length === 2) selar(...a);
    else if (cmd === 'merge' && /^\d+$/.test(a[0])) merge(a[0], a.includes('--so-conferir'));
    else if (cmd === 'no-ar' && /^[0-9a-f]{40}$/.test(a[0]) && a.length > 1) await noAr(a[0], a.slice(1));
    else throw new Error('uso: lote.mjs fila [n] | selar <id> <relatorio.json> | merge <pr> [--so-conferir] | no-ar <sha> <id...>');
  } catch (e) { console.error(`✗ ${e.message}`); process.exit(1); }
}
