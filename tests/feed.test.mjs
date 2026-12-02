/**
 * Testes do gerador do feed RSS (RF-FD-01..20).
 * Spec: docs/specs/feed-rss/SDD-feed.md
 * Padrão: node --test, fixtures em memória via callbacks.
 */
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  rfcDate,
  xmlEscape,
  montaFeed,
} from '../scripts/gen-feed.mjs';

// ---------------------------------------------------------------------------
// Helpers de fixture
// ---------------------------------------------------------------------------

const TEMAS = {
  engenharia: { nome: 'Engenharia', resumo: 'Texto do tema.' },
  aprendizagem: { nome: 'Aprendizagem', resumo: 'Outro tema.' },
};

function videoPublicado(overrides = {}) {
  return {
    id: 'AAAAAAAAAA1',
    slug: 'artigo-teste',
    status: 'publicado',
    temas: ['engenharia'],
    resumo: 'Resumo do artigo.',
    revisado_por: 'Issei',
    revisado_em: '2026-11-08',
    youtube: {
      titulo: 'Título do vídeo',
      publicado_em: '2025-06-01',
      descricao: 'Descrição do vídeo.',
    },
    ...overrides,
  };
}

function ecoMinimo(overrides = {}) {
  return {
    meta: { canonical_base: './' },
    pillars: [
      { id: 'p1', order: 1, nodes: ['pagina-a'] },
      { id: 'p2', order: 2, nodes: [] },
      { id: 'p3', order: 3, nodes: [] },
      { id: 'p4', order: 4, nodes: [] },
    ],
    nodes: {
      'pagina-a': {
        file: 'pagina-a.html',
        title: 'Página A',
        label: 'Página A',
        blurb: 'Blurb.',
        kind: 'Artigo',
        natureza: 'estudo',
        temas: ['engenharia'],
        descricao: 'Descrição da página A.',
        pillar: 'p1',
      },
    },
    entradas: [
      { id: 'index', file: 'index.html', label: 'Início', label_en: 'Home' },
      { id: 'curriculo', file: 'curriculo.html', label: 'Carreira', label_en: 'Career', descricao: 'Carreira do Issei.' },
      { id: 'catalogo', file: 'catalogo.html', label: 'Conteúdos', label_en: 'Contents', descricao: 'Catálogo.' },
      { id: 'videos', file: '/videos.html', label: 'Vídeos', label_en: 'Videos', descricao: 'Vídeos.' },
    ],
    trajetoria: [],
    crosslinks: [],
    ...overrides,
  };
}

/** HTML mínimo de página com datePublished. */
function htmlComData(datePublished, extraMeta = '') {
  return `<!doctype html><html><head>
<title>Página A | Maurício Yokoyama Issei</title>
<meta name="description" content="Descrição da página.">
${extraMeta}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebPage","name":"Página A",
"datePublished":"${datePublished}","url":"https://mauricio.issei.com.br/pagina-a"}
</script>
</head><body></body></html>`;
}

/** HTML mínimo de página em inglês (espelho). */
function htmlEn(titulo = 'Page A | Maurício Yokoyama Issei', desc = 'Description of page A.') {
  return `<!doctype html><html lang="en"><head>
<title>${titulo}</title>
<meta name="description" content="${desc}">
</head><body></body></html>`;
}

// ---------------------------------------------------------------------------
// rfcDate (RF-FD-13)
// ---------------------------------------------------------------------------

test('rfcDate formata data YYYY-MM-DD como RFC 822 com hora 12:00:00 -0300', () => {
  const result = rfcDate('2026-11-08');
  assert.match(result, /Sun, 08 Nov 2026 12:00:00 -0300/);
});

test('rfcDate aceita Date object', () => {
  const result = rfcDate(new Date('2026-01-15'));
  assert.match(result, /Thu, 15 Jan 2026 12:00:00 -0300/);
});

// ---------------------------------------------------------------------------
// xmlEscape (RF-FD-15)
// ---------------------------------------------------------------------------

test('xmlEscape escapa &, <, >, ", \'', () => {
  assert.equal(xmlEscape('a & b <c> "d" \'e\''), 'a &amp; b &lt;c&gt; &quot;d&quot; &apos;e&apos;');
});

test('xmlEscape não modifica texto sem caracteres especiais', () => {
  assert.equal(xmlEscape('texto simples'), 'texto simples');
});

// ---------------------------------------------------------------------------
// RF-FD-01: vídeo publicado entra
// ---------------------------------------------------------------------------

test('RF-FD-01: vídeo publicado aparece no feed PT', () => {
  const videos = [videoPublicado()];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const lerSrc = () => null;
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('<guid isPermaLink="true">https://mauricio.issei.com.br/videos/artigo-teste</guid>'), 'guid do vídeo presente');
});

// ---------------------------------------------------------------------------
// RF-FD-03: fichas, rascunhos e removidos não entram
// ---------------------------------------------------------------------------

test('RF-FD-03: vídeo ficha não entra no feed', () => {
  const videos = [videoPublicado({ status: 'ficha', slug: 'ficha-video' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(!pt.includes('ficha-video'), 'ficha não aparece no feed');
});

test('RF-FD-03: vídeo removido não entra no feed', () => {
  const videos = [videoPublicado({ status: 'removido', slug: 'removido-video' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(!pt.includes('removido-video'), 'removido não aparece no feed');
});

test('RF-FD-03: vídeo rascunho não entra no feed', () => {
  const videos = [videoPublicado({ status: 'rascunho', slug: 'rascunho-video' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(!pt.includes('rascunho-video'), 'rascunho não aparece no feed');
});

// ---------------------------------------------------------------------------
// RF-FD-02: nós do catálogo (pillars) entram
// ---------------------------------------------------------------------------

test('RF-FD-02: nó do catálogo aparece no feed', () => {
  const eco = ecoMinimo();
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlComData('2026-10-01') : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('<guid isPermaLink="true">https://mauricio.issei.com.br/pagina-a</guid>'), 'guid da página presente');
});

// ---------------------------------------------------------------------------
// RF-FD-04: página com noindex não entra
// ---------------------------------------------------------------------------

test('RF-FD-04: página com noindex meta não entra no feed', () => {
  const eco = ecoMinimo();
  const noindexHtml = htmlComData('2026-10-01', '<meta name="robots" content="noindex, follow">');
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? noindexHtml : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(!pt.includes('pagina-a'), 'página noindex não aparece no feed');
});

// ---------------------------------------------------------------------------
// RF-FD-05: ordem por data desc, empate por link alfa
// ---------------------------------------------------------------------------

test('RF-FD-05: itens ordenados por data decrescente', () => {
  const videos = [
    videoPublicado({ slug: 'antigo', revisado_em: '2026-01-01' }),
    videoPublicado({ slug: 'recente', revisado_em: '2026-11-08' }),
  ];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  const posRecente = pt.indexOf('recente');
  const posAntigo = pt.indexOf('antigo');
  assert.ok(posRecente < posAntigo, 'recente vem antes do antigo');
});

test('RF-FD-05: empate de data → ordem alfabética do link', () => {
  const videos = [
    videoPublicado({ slug: 'zzz-video', revisado_em: '2026-11-08' }),
    videoPublicado({ slug: 'aaa-video', revisado_em: '2026-11-08' }),
  ];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  const posAaa = pt.indexOf('aaa-video');
  const posZzz = pt.indexOf('zzz-video');
  assert.ok(posAaa < posZzz, 'aaa vem antes de zzz no empate');
});

// ---------------------------------------------------------------------------
// RF-FD-06: máximo 50 itens
// ---------------------------------------------------------------------------

test('RF-FD-06: feed limita a 50 itens', () => {
  const videos = Array.from({ length: 60 }, (_, i) => videoPublicado({
    slug: `video-${String(i).padStart(2, '0')}`,
    id: `VIDEO${String(i).padStart(5, '0')}`,
    revisado_em: `2026-${String((i % 12) + 1).padStart(2, '0')}-01`,
  }));
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  const count = (pt.match(/<item>/g) || []).length;
  assert.equal(count, 50, 'exatamente 50 itens no feed');
});

// ---------------------------------------------------------------------------
// RF-FD-07: título
// ---------------------------------------------------------------------------

test('RF-FD-07: title do vídeo vem de youtube.titulo', () => {
  const videos = [videoPublicado({ youtube: { titulo: 'Meu Vídeo Especial', publicado_em: '2025-06-01', descricao: '' } })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(pt.includes('<title>Meu Vídeo Especial</title>'), 'título do vídeo presente');
});

test('RF-FD-07: title da página vem do campo title do nó', () => {
  const eco = ecoMinimo();
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlComData('2026-10-01') : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('<title>Página A</title>'), 'título da página presente');
});

// ---------------------------------------------------------------------------
// RF-FD-08/09: link e guid
// ---------------------------------------------------------------------------

test('RF-FD-08/09: link e guid do vídeo usam /videos/<slug>', () => {
  const videos = [videoPublicado({ slug: 'meu-artigo' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  const url = 'https://mauricio.issei.com.br/videos/meu-artigo';
  assert.ok(pt.includes(`<link>${url}</link>`), 'link do vídeo correto');
  assert.ok(pt.includes(`<guid isPermaLink="true">${url}</guid>`), 'guid do vídeo correto');
});

test('RF-FD-08/09: link e guid da página usam /<file sem .html>', () => {
  const eco = ecoMinimo();
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlComData('2026-10-01') : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  const url = 'https://mauricio.issei.com.br/pagina-a';
  assert.ok(pt.includes(`<link>${url}</link>`), 'link da página correto');
  assert.ok(pt.includes(`<guid isPermaLink="true">${url}</guid>`), 'guid da página correto');
});

// ---------------------------------------------------------------------------
// RF-FD-10: pubDate
// ---------------------------------------------------------------------------

test('RF-FD-10: pubDate do vídeo vem de revisado_em', () => {
  const videos = [videoPublicado({ revisado_em: '2026-11-08' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(pt.includes('<pubDate>Sun, 08 Nov 2026 12:00:00 -0300</pubDate>'), 'pubDate do vídeo correto');
});

test('RF-FD-10: pubDate da página vem do datePublished do JSON-LD', () => {
  const eco = ecoMinimo();
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlComData('2026-10-01') : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('<pubDate>Thu, 01 Oct 2026 12:00:00 -0300</pubDate>'), 'pubDate da página correto');
});

// ---------------------------------------------------------------------------
// RF-FD-11: description
// ---------------------------------------------------------------------------

test('RF-FD-11: description do vídeo inclui resumo e frase "Vídeo publicado"', () => {
  const videos = [videoPublicado({ resumo: 'Resumo do artigo.' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(pt.includes('Resumo do artigo.'), 'resumo presente');
  assert.ok(pt.includes('Vídeo publicado no YouTube em'), 'frase de publicação presente');
});

test('RF-FD-11: description da página vem do campo descricao do nó', () => {
  const eco = ecoMinimo();
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlComData('2026-10-01') : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('Descrição da página A.'), 'descricao da página presente');
});

// ---------------------------------------------------------------------------
// RF-FD-12: category
// ---------------------------------------------------------------------------

test('RF-FD-12: category do vídeo inclui rótulo do tema', () => {
  const videos = [videoPublicado({ temas: ['engenharia'] })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(pt.includes('<category>Engenharia</category>'), 'categoria do tema presente');
});

test('RF-FD-12: category da página inclui tema e natureza', () => {
  const eco = ecoMinimo();
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlComData('2026-10-01') : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('<category>Engenharia</category>'), 'tema da página presente');
  assert.ok(pt.includes('<category>Estudo</category>'), 'natureza da página presente');
});

// ---------------------------------------------------------------------------
// RF-FD-13: data RFC 822
// ---------------------------------------------------------------------------

test('RF-FD-13: pubDate usa hora 12:00:00 -0300', () => {
  const result = rfcDate('2026-06-15');
  assert.ok(result.endsWith('12:00:00 -0300'), 'hora e fuso corretos');
});

// ---------------------------------------------------------------------------
// RF-FD-14: reprovação sem data
// ---------------------------------------------------------------------------

test('RF-FD-14: vídeo publicado sem revisado_em lança erro', () => {
  const videos = [videoPublicado({ revisado_em: undefined })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  assert.throws(
    () => montaFeed(videos, TEMAS, eco, { lerSrc: () => null }),
    { message: /data.*revisado_em|sem data/i },
  );
});

test('RF-FD-14: página sem datePublished no JSON-LD lança erro', () => {
  const eco = ecoMinimo();
  const htmlSemData = `<!doctype html><html><head>
<title>Página A | Maurício Yokoyama Issei</title>
<meta name="description" content="Desc.">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","name":"Página A"}</script>
</head><body></body></html>`;
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlSemData : null);
  assert.throws(
    () => montaFeed([], TEMAS, eco, { lerSrc }),
    { message: /datePublished|sem data/i },
  );
});

// ---------------------------------------------------------------------------
// RF-FD-15: escape XML
// ---------------------------------------------------------------------------

test('RF-FD-15: caracteres especiais no título são escapados', () => {
  const videos = [videoPublicado({ youtube: { titulo: 'Vídeo & IA: "teste"', publicado_em: '2025-06-01', descricao: '' } })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { pt } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null });
  assert.ok(pt.includes('V&iacute;deo &amp; IA: &quot;teste&quot;') || pt.includes('Vídeo &amp; IA: &quot;teste&quot;'), 'title escapado');
});

// ---------------------------------------------------------------------------
// RF-FD-16/17/18: feed EN
// ---------------------------------------------------------------------------

test('RF-FD-16: item sem espelho EN não aparece no feed EN', () => {
  const videos = [videoPublicado({ slug: 'sem-espelho' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const { en } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null, lerEnHtml: () => null });
  assert.ok(!en.includes('sem-espelho'), 'item sem espelho não aparece no feed EN');
});

test('RF-FD-16: item com espelho EN aparece no feed EN', () => {
  const videos = [videoPublicado({ slug: 'com-espelho' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const lerEnHtml = (rel) => (rel === 'videos/com-espelho.html' ? htmlEn('With Mirror | Maurício Yokoyama Issei', 'EN description.') : null);
  const { en } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null, lerEnHtml });
  assert.ok(en.includes('com-espelho'), 'item com espelho aparece no feed EN');
});

test('RF-FD-17: title e description do item EN vêm do espelho', () => {
  const videos = [videoPublicado({ slug: 'meu-artigo-en' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const lerEnHtml = (rel) => (rel === 'videos/meu-artigo-en.html' ? htmlEn('English Title | Maurício Yokoyama Issei', 'English description.') : null);
  const { en } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null, lerEnHtml });
  assert.ok(en.includes('<title>English Title</title>'), 'título EN correto');
  assert.ok(en.includes('English description.'), 'descrição EN correta');
});

test('RF-FD-18: link e guid do item EN usam /en/', () => {
  const videos = [videoPublicado({ slug: 'meu-artigo-en' })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const lerEnHtml = (rel) => (rel === 'videos/meu-artigo-en.html' ? htmlEn() : null);
  const { en } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null, lerEnHtml });
  const url = 'https://mauricio.issei.com.br/en/videos/meu-artigo-en';
  assert.ok(en.includes(`<link>${url}</link>`), 'link EN correto');
  assert.ok(en.includes(`<guid isPermaLink="true">${url}</guid>`), 'guid EN correto');
});

test('RF-FD-18: itens EN não têm category', () => {
  const videos = [videoPublicado({ slug: 'com-cat', temas: ['engenharia'] })];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const lerEnHtml = (rel) => (rel === 'videos/com-cat.html' ? htmlEn() : null);
  const { en } = montaFeed(videos, TEMAS, eco, { lerSrc: () => null, lerEnHtml });
  assert.ok(!en.includes('<category>'), 'sem category no feed EN');
});

// ---------------------------------------------------------------------------
// RF-FD-20: determinismo
// ---------------------------------------------------------------------------

test('RF-FD-20: a mesma entrada gera saída idêntica em duas chamadas', () => {
  const videos = [videoPublicado()];
  const eco = ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} });
  const lerSrc = () => null;
  const r1 = montaFeed(videos, TEMAS, eco, { lerSrc });
  const r2 = montaFeed(videos, TEMAS, eco, { lerSrc });
  assert.equal(r1.pt, r2.pt, 'feed PT determinístico');
  assert.equal(r1.en, r2.en, 'feed EN determinístico');
});

// ---------------------------------------------------------------------------
// Estrutura do canal (atom:link, language, etc.)
// ---------------------------------------------------------------------------

test('canal PT tem atom:link self e hub', () => {
  const { pt } = montaFeed([], TEMAS, ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} }), { lerSrc: () => null });
  assert.ok(pt.includes('href="https://mauricio.issei.com.br/feed.xml"'), 'self link PT');
  assert.ok(pt.includes('pubsubhubbub.appspot.com'), 'hub WebSub presente');
  assert.ok(pt.includes('<language>pt-BR</language>'), 'idioma PT');
});

test('canal EN tem atom:link self com /en/feed.xml', () => {
  const { en } = montaFeed([], TEMAS, ecoMinimo({ pillars: [{ id: 'p1', order: 1, nodes: [] }, { id: 'p2', order: 2, nodes: [] }, { id: 'p3', order: 3, nodes: [] }, { id: 'p4', order: 4, nodes: [] }], nodes: {} }), { lerSrc: () => null, lerEnHtml: () => null });
  assert.ok(en.includes('href="https://mauricio.issei.com.br/en/feed.xml"'), 'self link EN');
  assert.ok(en.includes('<language>en</language>'), 'idioma EN');
});

// ---------------------------------------------------------------------------
// datePublished em @graph (como frustracao-diante-da-ia)
// ---------------------------------------------------------------------------

test('datePublished é lido de WebPage em @graph', () => {
  const eco = ecoMinimo();
  const htmlGraph = `<!doctype html><html><head>
<title>Página A | Maurício Yokoyama Issei</title>
<meta name="description" content="Desc.">
<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[
  {"@type":"WebPage","name":"Página A","datePublished":"2026-12-01","url":"https://mauricio.issei.com.br/pagina-a"},
  {"@type":"Person","name":"Issei"}
]}
</script>
</head><body></body></html>`;
  const lerSrc = (rel) => (rel === 'pagina-a.html' ? htmlGraph : null);
  const { pt } = montaFeed([], TEMAS, eco, { lerSrc });
  assert.ok(pt.includes('<pubDate>Tue, 01 Dec 2026 12:00:00 -0300</pubDate>'), 'datePublished lido do @graph');
});
