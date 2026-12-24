import { defineConfig } from 'vite'
import { resolve, parse } from 'path';
import { existsSync, readFileSync } from 'fs';
import tailwindcss from '@tailwindcss/vite'
import { globSync } from 'glob';
import sitemap from 'vite-plugin-sitemap';
import { transicoes } from './src/transicoes/plugin.mjs';

/*
 * Fichas de vídeo sem artigo revisado são `noindex` (SDD-fase-1 §2, D4) e não
 * podem ser oferecidas no sitemap. A lista é escrita por scripts/gen-videos.mjs,
 * que é quem sabe o status de cada vídeo.
 */
const VIDEOS_NOINDEX = existsSync(resolve(__dirname, 'scripts/videos/sitemap-exclude.json'))
  ? JSON.parse(readFileSync(resolve(__dirname, 'scripts/videos/sitemap-exclude.json'), 'utf8'))
  : [];


/*
 * Seleciona os HTMLs de src/, exceto backups e templates.
 *
 * O glob publicava `index-bkp.html` e `index.template.html` em produção — e o
 * vite-plugin-sitemap os oferecia ao Google como páginas legítimas, duplicando
 * o conteúdo da home. Arquivo de trabalho não é página.
 */
const EXCLUIR = /(^|[.-])(bkp|backup|template)$/i;

/*
 * `src/en/*.html` é o gêmeo digital em inglês, gerado por
 * `scripts/i18n/translate.py` (ver a skill `sync-i18n`). Entra no build como
 * ponto de entrada próprio para que o Vite processe os seus assets e o
 * sitemap ofereça as rotas `/en/` ao Google.
 *
 * A chave do input é o caminho relativo SEM extensão (`en/index`, não
 * `index`): duas páginas com o mesmo nome-base em pastas diferentes colidiriam
 * e o Rollup descartaria uma delas em silêncio.
 */
/*
 * `src/videos/` e `src/temas/` são gerados por scripts/gen-videos.mjs a partir de
 * content/ (docs/specs/pages/videos-youtube/SDD-fase-1.md) — um nível a mais que
 * as páginas escritas à mão. A chave do input já carrega a pasta (`videos/<slug>`).
 */
const htmlFiles = globSync(['src/*.html', 'src/en/*.html', 'src/videos/*.html', 'src/temas/*.html', 'src/en/temas/*.html', 'src/en/videos/*.html']).filter(
  (file) => !EXCLUIR.test(parse(file).name)
);
const htmlInput = Object.fromEntries(
  htmlFiles.map(file => [
    file.replace(/^src\//, '').replace(/\.html$/, ''),
    resolve(__dirname, file)
  ])
);

/*
 * `.well-known/*` são nomes IANA sem extensão. Servidos por sync do S3 eles
 * caem em `binary/octet-stream`, e o dev/preview do Vite faz o mesmo — aí um
 * scanner estrito (isitagentready, cliente RFC 9728) rejeita o JSON. Em
 * produção o header é corrigido por `infra/scripts/apply-markdown-headers.sh`;
 * aqui, para o dev bater com a produção e os testes poderem cobrir isso.
 */
const wellKnownJsonContentType = () => {
  const mw = (req, res, next) => {
    if (req.url && req.url.startsWith('/.well-known/') && !/\.\w+$/.test(req.url.split('?')[0])) {
      const type = req.url.includes('api-catalog') ? 'application/linkset+json' : 'application/json';
      res.setHeader('Content-Type', `${type}; charset=utf-8`);
    }
    next();
  };
  return {
    name: 'well-known-json-content-type',
    configureServer(s) { s.middlewares.use(mw); },
    configurePreviewServer(s) { s.middlewares.use(mw); },
  };
};

/*
 * WebMCP em toda página (docs/specs/AGENT_READINESS_POR_PAGINA.md, D3): o
 * scanner de agent readiness carrega a página e conta as tools registradas em
 * `navigator.modelContext`. Injetar no build cobre também as páginas futuras.
 * Sem `order: 'pre'`, a tag entra depois do processamento de HTML do Vite e
 * `public/webmcp.js` não é empacotado.
 */
const webmcp = () => ({
  name: 'webmcp',
  transformIndexHtml: () => [
    { tag: 'script', attrs: { type: 'module', src: '/webmcp.js' }, injectTo: 'body' },
  ],
});

/*
 * `hreflang` recíproco (SDD-i18n-en §6.1; auditoria-v2 AV2-13): o gerador do gêmeo escreve o trio no espelho EN,
 * mas a página PT ficava sem a volta — e anotação sem volta é ignorada pelos buscadores. Injetar no build cobre as
 * páginas PT com espelho sem editar a fonte (o que tornaria todos os espelhos "velhos" para o sync-i18n).
 */
const SITE = 'https://mauricio.issei.com.br';
const hreflangPt = () => ({
  name: 'hreflang-pt',
  transformIndexHtml(html, ctx) {
    const file = ctx.filename.replace(/\\/g, '/');
    // Página da raiz (`src/x.html`) ou vídeo publicado (`src/videos/x.html`, SDD-fase-2 §6).
    const m = file.match(/\/src\/((?:videos\/)?[^/]+)\.html$/);
    if (!m || /<link\b[^>]*\bhreflang=/.test(html) || !existsSync(resolve(__dirname, 'src/en', `${m[1]}.html`))) return;
    const slug = m[1];
    const pt = slug === 'index' ? '/' : `/${slug}`;
    const en = slug === 'index' ? '/en/' : `/en/${slug}`;
    return [['pt-BR', pt], ['en', en], ['x-default', pt]].map(([lang, rota]) => ({
      tag: 'link', attrs: { rel: 'alternate', hreflang: lang, href: SITE + rota }, injectTo: 'head',
    }));
  },
});

/*
 * Indicador de foco de base em toda página (docs/specs/a11y-first, Fase 6).
 * O anel padrão do Chrome sai quase preto (rgb(16,16,16)) em páginas escuras — invisível, e
 * a SC 2.4.7 falha sem que o axe note. `:where()` tem especificidade zero: qualquer estilo de
 * foco da própria página continua mandando; só preenche o que não tem nenhum.
 * `summary` em contêiner `overflow:hidden` (acordeões com cantos arredondados) tem o anel recortado:
 * o deslocamento negativo o mantém dentro da caixa.
 * `scroll-padding-top` (SC 2.4.11, auditoria-v2 AV2-05): ao voltar com Shift+Tab o navegador rola o foco para a
 * borda de cima da janela, para baixo do cabeçalho fixo (28 páginas têm um, de 61 a 81 px). 6rem cobre todos;
 * `:where()` deixa a página com valor próprio (develop-engineering, salesforce-agentic-*) mandar.
 */
/*
 * Autodescoberta do feed RSS em toda página (RF-FD-24, RF-FD-25): injeta o
 * <link rel="alternate" type="application/rss+xml"> apontando para /feed.xml
 * nas páginas PT-BR e para /en/feed.xml nas páginas /en/.
 */
const rssFeedLink = () => ({
  name: 'rss-feed-link',
  transformIndexHtml(html, ctx) {
    const file = ctx.filename.replace(/\\/g, '/');
    const isEn = file.includes('/src/en/');
    const href = isEn ? '/en/feed.xml' : '/feed.xml';
    if (html.includes('application/rss+xml')) return;
    return [{ tag: 'link', attrs: { rel: 'alternate', type: 'application/rss+xml', title: 'Maurício Yokoyama Issei', href }, injectTo: 'head' }];
  },
});

const focusBase = () => ({
  name: 'a11y-focus-base',
  transformIndexHtml: () => [
    {
      tag: 'style',
      attrs: { id: 'a11y-base' },
      children:
        ':where(a[href],button,summary,input,select,textarea,[tabindex]:not([tabindex="-1"])):focus-visible{outline:2px solid #58a6ff;outline-offset:2px}' +
        'summary:focus-visible{outline-offset:-4px}' +
        ':where(html){scroll-padding-top:6rem}',
      injectTo: 'head-prepend',
    },
    /*
     * "Conteúdo refém do JavaScript" (A11Y.md §6; auditoria-v2 AV2-09): animação de entrada que parte de `opacity:0`
     * deixava até 91% do texto invisível sem JS. A classe `js` entra antes do primeiro paint e as regras de revelação
     * só escondem sob `.js` — sem script, o estado padrão é o legível.
     */
    { tag: 'script', children: "document.documentElement.classList.add('js')", injectTo: 'head-prepend' },
  ],
});

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    target: 'esnext',
    rollupOptions: {
      input: htmlInput,
    },
  },
  plugins: [
    tailwindcss(),
    wellKnownJsonContentType(),
    webmcp(),
    focusBase(),
    rssFeedLink(),
    hreflangPt(),
    transicoes(), // SDD-transicoes-entre-paginas: só a família de vídeos
    sitemap({
      hostname: 'https://mauricio.issei.com.br',
      generateRobotsTxt: false,
      /*
       * O sitemap é um convite explícito à indexação. Sem esta lista ele
       * oferecia ao Google a área administrativa, a página de erro e utilitários
       * internos — conteúdo que não deve aparecer em busca.
       */
      exclude: [
        '/404',
        '/mapmind',
        '/exemplopdi',
        '/vsl',
        '/proposta', // executiva não listada: noindex e fora do sitemap
        '/entrevista-acessibilidade-streaming', // ferramenta de entrevista não listada: noindex
        '/busca', // página da busca: noindex, gerada por scripts/gen-busca.mjs
        /*
         * Não são páginas: `seo-aeo.jsonld.html` é um bloco JSON-LD e
         * `/assets/*` são artefatos com hash. O sitemap os oferecia ao Google
         * como URLs, e o Google os contava em "Não encontrado (404)".
         */
        '/seo-aeo.jsonld',
        /^\/assets\//,
        ...VIDEOS_NOINDEX,
      ],
    })
  ]
})