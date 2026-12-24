// Injetor AEO/GEO idempotente.
//   node scripts/seo/build-aeo.mjs [slug ...] [--dry] [--check]
// - Sem slugs: processa todas as páginas de pages.mjs.
// - Remove blocos AEO antigos + tags de meta conflitantes no <head>, reinsere o bloco gerado.
// - Insere o bloco visível (Em síntese + FAQ) no marcador <!-- AEO-BODY --> ou antes do último <footer>.
// - --dry: imprime o <head> resultante do primeiro slug, sem gravar.
// - --check: não grava; sai ≠ 0 se alguma página ou gêmeo public/<slug>.md divergir de pages.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from './pages.mjs';
import { buildHead, buildBody, buildMd } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, '../../src');
const PUB = path.resolve(__dirname, '../../public');

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const check = args.includes('--check');
const divergentes = [];
const slugs = args.filter((a) => !a.startsWith('--'));

const LUGAR = '<!-- AEO-LUGAR -->'; // só existe em memória
const SEPARADOR = /^<!-- ={10,} -->\n/; // primeira linha do bloco, fora dos marcadores AEO

// Remove tags de meta gerenciadas no <head> (fora dos marcadores, já removidos antes).
function stripManagedHeadTags(head) {
  const patterns = [
    /^[\t ]*<link[^>]*rel=["']canonical["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*name=["']robots["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*name=["']author["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*name=["']keywords["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*name=["']theme-color["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*property=["']og:[^"']*["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*property=["']article:[^"']*["'][^>]*>\s*$/gim,
    /^[\t ]*<meta[^>]*name=["']twitter:[^"']*["'][^>]*>\s*$/gim,
    /^[\t ]*<link[^>]*rel=["']alternate["'][^>]*type=["']text\/markdown["'][^>]*>\s*$/gim,
    /^[\t ]*<script[^>]*googletagmanager\.com\/gtag[^>]*><\/script>\s*$/gim,
    // O snippet do GA4 sai; o consent-default inline (marcado por __consentDefault) fica:
    // ele PRECISA vir antes do gtag.js, e sem esta exceção cada regeneração o apagava.
    /^[\t ]*<script>(?![^<]*__consentDefault)[^<]*gtag\([^<]*<\/script>\s*$/gim,
    /[\t ]*<script[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi,
    /<!--\s*Open Graph\s*-->\s*/gi,
  ];
  return patterns.reduce((h, re) => h.replace(re, ''), head);
}

function processPage(p) {
  const file = path.join(SRC, `${p.slug}.html`);
  // Com core.autocrlf, a cópia de trabalho no Windows vem em CRLF. As regex de
  // limpeza abaixo esperam \n: em CRLF elas não casavam, e cada execução
  // empilhava mais um separador e mais um bloco (30 páginas tocadas numa
  // regeneração de uma só, em 2026-10-11). Processa em LF e devolve o EOL original.
  const original = fs.readFileSync(file, 'utf8');
  const crlf = original.includes('\r\n');
  let html = original.replace(/\r\n/g, '\n');

  // 1) limpa execuções anteriores
  // O bloco sai e deixa LUGAR: o seguinte entra na mesma posição. Sem isso ele ia para o fim
  // do <head>, e regenerar tudo mexia em mais de 30 páginas sem mudar conteúdo nenhum.
  html = html.replace(/<!-- AEO:START[\s\S]*?<!-- AEO:END -->/, LUGAR);
  // O bloco visível some, mas o MARCADOR fica no lugar dele.
  //
  // O marcador `<!-- AEO-BODY -->` é consumido na primeira injeção (vira o
  // bloco). Se a limpeza o apagasse junto, a regeneração seguinte não teria
  // como saber onde o autor quis o bloco e cairia no fallback "antes do último
  // <footer>" — devolvendo ao rodapé um resumo deliberadamente posicionado no
  // topo. Era exatamente o que acontecia: a posição sobrevivia a uma execução e
  // se perdia na próxima, em silêncio.
  html = html.replace(
    /([\t ]*)<!-- AEO-BODY:START[\s\S]*?<!-- AEO-BODY:END -->\n?/,
    (_, indent) => `${indent}<!-- AEO-BODY -->\n`
  );

  // 2) split head/body e de-dup no head
  const hi = html.indexOf('</head>');
  if (hi === -1) throw new Error(`${p.slug}: sem </head>`);
  let head = html.slice(0, hi);
  let rest = html.slice(hi);
  head = stripManagedHeadTags(head);

  // 3) grava o bloco no lugar em que ele já estava; página nova recebe antes de </head>
  const headBlock = buildHead(p);
  head = head.includes(LUGAR)
    ? head.replace(LUGAR, () => headBlock.replace(SEPARADOR, '')) // o separador já está no arquivo
    : `${head.replace(/\s*$/, '\n')}  ${headBlock}\n`;
  html = head + rest;

  // 4) bloco visível
  const body = buildBody(p);
  if (body) {
    if (html.includes('<!-- AEO-BODY -->')) {
      html = html.replace('<!-- AEO-BODY -->', body);
    } else {
      const fi = html.lastIndexOf('<footer');
      const at = fi !== -1 ? fi : html.lastIndexOf('</body>');
      html = html.slice(0, at) + body + '\n' + html.slice(at);
    }
  }

  if (dry) {
    const nh = html.indexOf('</head>');
    console.log(`\n===== ${p.slug} (dry) <head> =====\n` + html.slice(0, nh).slice(-2600));
    return;
  }
  // Grava só o que mudou: regenerar uma página não toca as outras.
  gravar(file, original, crlf ? html.replace(/\n/g, '\r\n') : html);

  if (p.hasMd && p.slug !== 'catalogo') { // public/catalogo.md é do gen-catalogo.mjs (tem os recentes)
    const mdFile = path.join(PUB, `${p.slug}.md`);
    const antes = fs.existsSync(mdFile) ? fs.readFileSync(mdFile, 'utf8') : '';
    const md = buildMd(p);
    gravar(mdFile, antes, antes.includes('\r\n') ? md.replace(/\r?\n/g, '\r\n') : md);
  }
}

function gravar(file, antes, depois) {
  if (antes === depois) return;
  const rel = path.relative(path.resolve(SRC, '..'), file);
  divergentes.push(rel);
  if (check) return console.error(`✗ [aeo] ${rel}`);
  fs.writeFileSync(file, depois);
  console.log(`✓ [aeo] ${rel}`);
}

const list = slugs.length ? PAGES.filter((p) => slugs.includes(p.slug)) : PAGES;
if (!list.length) { console.error('Nenhuma página correspondente em pages.mjs:', slugs); process.exit(1); }
for (const p of list) processPage(p);
if (check && divergentes.length) {
  console.error(`✗ [aeo] ${divergentes.length} arquivo(s) fora de sincronia com pages.mjs. Rode: node scripts/seo/build-aeo.mjs`);
  process.exit(1);
}
if (!dry) console.log(`✓ [aeo] ${list.length} página(s), ${divergentes.length} arquivo(s) atualizado(s)`);
