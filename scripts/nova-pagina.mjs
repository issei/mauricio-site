#!/usr/bin/env node
/*
 * Página nova a partir da spec aceita — spec evolução v2.0, §4.4 e §4.5 (CA-03).
 *
 *   npm run nova-pagina -- <slug>
 *
 * 1ª vez (sem spec): cria docs/specs/pages/<slug>/SPEC.md com o modelo e para.
 * Depois do aceite do Issei (`status: aceita…` na spec): lê o bloco `pagina` da spec e cria
 * o HTML, o CSS, o teste, o nó do YAML e a entrada de SEO. Por fim roda os geradores.
 *
 * Tudo é conferido em memória antes da primeira gravação. Nada que exista é sobrescrito.
 * O texto da página não é inventado: onde falta, fica "[ESCREVER: …]", e
 * tests/nova-pagina.test.mjs reprova a página enquanto o aviso existir.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import YAML from 'yaml';
import { loadEcossistema, validar, ROOT, YAML_PATH } from './catalogo/dados.mjs';

const RESERVADOS = ['en', 'videos', 'temas', 'busca', 'static', 'assets', 'img', 'js', 'index'];
const SCHEMAS = ['Article', 'TechArticle', 'ScholarlyArticle'];
const OBRIGATORIOS = ['prefixo', 'titulo', 'h1', 'descricao', 'menu', 'cartao', 'assunto', 'formato', 'pilar', 'natureza', 'temas', 'publicado_em'];

const ler = (rel) => readFileSync(join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const falhar = (msgs) => { throw new Error([].concat(msgs).join('\n')); };
const html = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const texto = (s) => JSON.stringify(s); // aspas duplas do JSON valem em YAML
const js = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const hoje = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());

/** Lê o bloco ```yaml da spec. */
export function lerSpec(md) {
  const bloco = /```yaml\n([\s\S]*?)```/.exec(md);
  if (!bloco) falhar('a spec não tem o bloco ```yaml do modelo');
  return YAML.parse(bloco[1]);
}

/** Erros dos dados da spec que não dependem do YAML do site. */
function conferirDados(slug, p) {
  const e = [];
  for (const c of OBRIGATORIOS) if (p[c] === undefined || p[c] === null || p[c] === '') e.push(`pagina.${c}: falta preencher`);
  if (e.length) return e;
  if (/<|\.\.\.|AAAA/.test([p.titulo, p.h1, p.descricao, p.menu, p.cartao, p.assunto].join(' '))) e.push('pagina: sobrou texto do modelo (<…>, ... ou AAAA)');
  if (!/^[a-z]{2,3}$/.test(p.prefixo)) e.push(`pagina.prefixo: "${p.prefixo}" (use 2 ou 3 letras minúsculas)`);
  else {
    const usado = readdirSync(join(ROOT, 'src')).filter((f) => f.endsWith('.css') || f.endsWith('.html'))
      .find((f) => new RegExp(`(\\.|class="[^"]*\\b|--)${p.prefixo}-`).test(ler(`src/${f}`)));
    if (usado) e.push(`pagina.prefixo: "${p.prefixo}-" já é usado em src/${usado}`);
  }
  if (p.titulo.length < 10 || p.titulo.length > 60) e.push(`pagina.titulo: ${p.titulo.length} caracteres (10 a 60)`);
  if (p.descricao.length < 50 || p.descricao.length > 160) e.push(`pagina.descricao: ${p.descricao.length} caracteres (50 a 160)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(p.publicado_em)) || Number.isNaN(Date.parse(p.publicado_em))) e.push(`pagina.publicado_em: "${p.publicado_em}" (use AAAA-MM-DD)`);
  if (!SCHEMAS.includes(p.schema ?? 'Article')) e.push(`pagina.schema: "${p.schema}" (${SCHEMAS.join(', ')})`);
  return e;
}

/** Acrescenta o nó e sobe meta.version (minor), por texto: os comentários do YAML são documentação. */
export function novoYaml(yaml, slug, p, data) {
  const troca = (re, por, oque) => {
    if (!re.test(yaml)) falhar(`specs/ecosystem.nav.yaml mudou de forma: não achei ${oque}`);
    yaml = yaml.replace(re, por);
  };
  const [maior, menor] = /^ {2}version: "(\d+)\.(\d+)\.\d+"/m.exec(yaml)?.slice(1) ?? falhar('meta.version ausente');
  const versao = `${maior}.${Number(menor) + 1}.0`;
  troca(/^( {2}version: ")[^"]+/m, (_, a) => a + versao, 'meta.version');
  troca(/^( {2}updated: ")[^"]+("\n)/m, (_, a, b) => `${a}${data}${b}  # ${versao} — entra \`${slug}\` em ${p.pilar}.\n  #         Spec: docs/specs/pages/${slug}/SPEC.md.\n`, 'meta.updated');
  troca(new RegExp(`(\\n  - id: ${p.pilar}\\n[\\s\\S]*?\\n    nodes: \\[[^\\]]*)\\]`), (_, a) => `${a}, ${slug}]`, `a lista nodes de ${p.pilar}`);
  const no = [
    `  ${slug}:`, `    file: "${slug}.html"`, `    title: ${texto(p.h1)}`,
    ...(p.rotulo ? [`    label: ${texto(p.rotulo)}`] : []),
    `    blurb: ${texto(p.menu)}`, `    pillar: ${p.pilar}`, `    kind: ${texto(p.formato)}`,
    `    natureza: ${p.natureza}`, `    temas: [${p.temas.join(', ')}]`,
    `    assunto: ${texto(p.assunto)}`, `    descricao: ${texto(p.cartao)}`, '',
  ].join('\n');
  // Fim da seção do pilar: a linha em branco antes do próximo "  # --- … ---".
  troca(new RegExp(`(\\n  # --- ${p.pilar.toUpperCase()} ---\\n[\\s\\S]*?\\n)(\\n  # --- )`), (_, a, b) => a + no + b, `a seção ${p.pilar.toUpperCase()} de nodes`);
  return { yaml, versao };
}

/** Entrada mínima de scripts/seo/pages.mjs: só o que a spec diz. Resumo e perguntas são do autor. */
export function novaEntradaSeo(pages, slug, p, nomesDosTemas) {
  const lista = (xs) => `[${xs.map(js).join(', ')}]`;
  const termos = [...new Set([p.assunto, ...nomesDosTemas])];
  const entrada = `
  {
    slug: ${js(slug)}, type: ${js(p.schema ?? 'Article')}, tier: 'A', hasMd: true,
    mdFromMain: true,
    title: ${js(p.titulo)},
    headline: ${js(p.h1)},
    description: ${js(p.descricao)},
    datePublished: '${p.publicado_em}', dateModified: '${p.publicado_em}',
    section: ${js(p.assunto)},
    tags: ${lista(termos)},
    keywords: ${lista(termos)},
    about: [${termos.map((t) => `{ name: ${js(t)} }`).join(', ')}],
    og: { eyebrow: ${js(`${p.assunto} · ${p.formato}`)}, title: ${js(p.rotulo || p.h1)} },
  },
];
`;
  if (!pages.endsWith('\n];\n')) falhar('scripts/seo/pages.mjs mudou de forma: não achei o fim de PAGES');
  return pages.slice(0, -'];\n'.length) + entrada;
}

/** Planeja tudo em memória. @returns {{criar:Object<string,string>, mudar:Object<string,string>, versao:string}} */
export function planejar(slug, data = hoje()) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '')) falhar(`slug inválido: "${slug ?? ''}". Use letras minúsculas sem acento, números e hífen.`);
  if (RESERVADOS.includes(slug)) falhar(`slug reservado: ${slug}`);
  const specPath = `docs/specs/pages/${slug}/SPEC.md`;
  const novos = [`src/${slug}.html`, `src/${slug}.css`, `tests/${slug}.spec.js`];
  const dados = loadEcossistema();
  const pages = ler('scripts/seo/pages.mjs');
  const jaExiste = [...novos, `public/${slug}.md`].filter((f) => existsSync(join(ROOT, f)));
  if (dados.eco.nodes[slug]) jaExiste.push(`nó ${slug} em specs/ecosystem.nav.yaml`);
  if (pages.includes(`slug: '${slug}'`)) jaExiste.push(`entrada ${slug} em scripts/seo/pages.mjs`);
  if (jaExiste.length) falhar(['já existe, e este comando não sobrescreve:', ...jaExiste.map((f) => `  ${f}`)]);

  if (!existsSync(join(ROOT, specPath))) {
    const modelo = ler('docs/specs/PAGE_SPEC_TEMPLATE.md');
    const corpo = modelo.slice(modelo.indexOf('\n---\n') + 5).trimStart()
      .replaceAll('<slug>', slug).replace('<AAAA-MM-DD>', data);
    return { criar: { [specPath]: `# Página /${slug}\n\n${corpo}` }, mudar: {}, soSpec: true };
  }

  const spec = lerSpec(ler(specPath));
  if (!/^aceita\b/i.test(String(spec.status ?? ''))) falhar(`${specPath}: status "${spec.status}". A página só nasce de spec aceita pelo Issei ("status: aceita, <data>, <palavras dele>").`);
  const p = spec.pagina ?? falhar(`${specPath}: falta o bloco "pagina"`);
  const erros = conferirDados(slug, p);
  if (erros.length) falhar([`${specPath}:`, ...erros.map((e) => `  ${e}`)]);
  if (!dados.eco.pillars.some((x) => x.id === p.pilar)) falhar(`pagina.pilar: "${p.pilar}" não existe`);
  if (!Array.isArray(p.temas)) falhar('pagina.temas: use uma lista, por exemplo [engenharia-agentica]');

  const { yaml, versao } = novoYaml(ler('specs/ecosystem.nav.yaml'), slug, p, data);
  const invalidos = validar({ eco: YAML.parse(yaml), temas: dados.temas }); // as mesmas invariantes do site
  if (invalidos.length) falhar([`${specPath}: o nó não passa no esquema do ecossistema:`, ...invalidos.map((e) => `  ${e}`)]);

  const preencher = (arquivo, esc = (s) => s) => {
    const v = { ...p, slug, px: p.prefixo, ano: String(p.publicado_em).slice(0, 4) };
    return ler(`scripts/nova-pagina/${arquivo}`).replace(/\{\{(\w+)\}\}/g, (_, k) => esc(v[k] ?? falhar(`modelo pede {{${k}}}`)));
  };
  return {
    criar: { [novos[0]]: preencher('modelo.html', html), [novos[1]]: preencher('modelo.css', (s) => String(s).replaceAll('*/', '')), [novos[2]]: preencher('modelo.spec.js') },
    mudar: {
      'specs/ecosystem.nav.yaml': yaml,
      'scripts/seo/pages.mjs': novaEntradaSeo(pages, slug, p, p.temas.map((t) => dados.temas[t].nome)),
    },
    versao,
  };
}

function main() {
  const args = process.argv.slice(2);
  const slug = args.find((a) => !a.startsWith('--'));
  let plano;
  try { plano = planejar(slug); } catch (e) {
    console.error(`✗ [nova-pagina] ${e.message}\nNada foi gravado.`);
    process.exit(1);
  }
  for (const [f, t] of Object.entries(plano.criar)) {
    mkdirSync(dirname(join(ROOT, f)), { recursive: true });
    writeFileSync(join(ROOT, f), t, { flag: 'wx' });
    console.log(`✓ [nova-pagina] criado ${f}`);
  }
  if (plano.soSpec) {
    console.log(`\nPreencha a spec, leve ao Issei e, com o aceite, troque o status para "aceita, <data>, <palavras dele>".\nDepois rode de novo: npm run nova-pagina -- ${slug}`);
    return;
  }
  for (const [f, t] of Object.entries(plano.mudar)) { writeFileSync(join(ROOT, f), t); console.log(`✓ [nova-pagina] atualizado ${f}`); }

  const no = (script, ...a) => spawnSync(process.execPath, [join(ROOT, script), ...a], { cwd: ROOT, stdio: 'inherit' }).status === 0;
  const gerou = no('scripts/gerar.mjs');
  const og = !args.includes('--sem-og') && no('scripts/seo/gen-og.mjs', slug);
  console.log(`
Falta fazer (skill new-page):
${gerou ? '' : '  · corrigir a falha dos geradores acima e rodar npm run gen\n'}  · escrever o texto: procure "[ESCREVER" em src/${slug}.html, e rode npm run gen depois
  · resumo (tldr), perguntas (faq) e fontes (citation) em scripts/seo/pages.mjs, se a spec pedir
  · um teste para cada requisito da spec, em tests/${slug}.spec.js
${og ? '' : `  · imagem de compartilhamento: node scripts/seo/gen-og.mjs ${slug} (na nuvem, com PW_CHROMIUM=<caminho do Chromium>)\n`}  · nota no REPORT.md, npm run gate -- --paginas ${slug}, tradução e PR (skill ship-page)`);
  if (!gerou) process.exit(1);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
