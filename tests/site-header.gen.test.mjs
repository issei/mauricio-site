/**
 * Cabeçalho comum (F1b) — gerador e marcadores.
 * Spec: docs/specs/arquitetura-informacao/SDD-F1-F1b.md (Parte 2, RF-F1b-01 a RF-F1b-17, F1b.6).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { planejar, areaDe, parDe, renderCabecalho, renderTrilha, hrefEntrada } from '../scripts/gen-cabecalho.mjs';
import { loadEcossistema, temaPrincipal, ROOT } from '../scripts/catalogo/dados.mjs';

const { eco, temas } = loadEcossistema();

/** Lote L1 (F1b.5): entradas, legais e as páginas geradas de vídeos e temas. */
const L1 = ['index', 'curriculo', 'catalogo', 'videos', 'privacidade', 'termos', 'cookies', '404'];
/** Lote L2 (F1b.5): as 14 páginas com trilha própria (G-B). */
const L2 = ['acessibilidade', 'agent-ready', 'aprendizagem-autorregulada', 'aprendizagem-autorregulada-artigo', 'capacidade-antes-do-acesso', 'case-agents', 'curiosidade-e-investigacao', 'da-execucao-a-orquestracao', 'develop-engineering', 'digital-workplace-agentico', 'engenharia-agentes-ia', 'engenharia-confianca', 'especificacao-conversacional', 'formulacao-de-problemas'];
/** Lote L3 (F1b.5): as 9 páginas com barra própria de site (G-C). */
const L3 = ['artifice', 'devin', 'devops-salesforce', 'knowledge-os-presentation', 'proposta-observabilidade-mobile', 'salesforce-agentic-dev', 'salesforce-agentic-quickstart', 'socialselling', 'service-operations-2-0'];

test('todo bloco gerado está em dia (gen-cabecalho --check)', () => {
  const fora = planejar().filter((p) => p.antes !== p.depois).map((p) => p.rel);
  assert.deepEqual(fora, []);
});

test('os lotes L1, L2 e L3 têm os marcadores, inclusive temas e fichas de vídeo', () => {
  const comMarca = new Set(planejar().map((p) => p.rel));
  const temas = readdirSync(join(ROOT, 'src/temas')).map((f) => `temas/${f}`);
  const fichas = readdirSync(join(ROOT, 'src/videos')).map((f) => `videos/${f}`);
  const faltando = [...L1, ...L2, ...L3].map((s) => `${s}.html`).concat(temas, fichas).filter((r) => !comMarca.has(r));
  assert.deepEqual(faltando, []);
});

test('RF-F1b-06 · um só <header> filho direto do <body> nas páginas do L1, do L2 e do L3', () => {
  for (const s of [...L1, ...L2, ...L3]) {
    const html = readFileSync(join(ROOT, 'src', `${s}.html`), 'utf8');
    const corpo = html.slice(html.indexOf('<body'));
    // header de topo = não está dentro de article/section/main/aside/nav
    const semAninhados = corpo.replace(/<(article|section|main|aside|nav)\b[\s\S]*?<\/\1>/g, '');
    const headers = semAninhados.match(/<header\b/g) || [];
    assert.equal(headers.length, 1, `${s}: ${headers.length} <header> de topo`);
  }
});

test('RF-F1b-01/02 · rótulos e ordem vêm do YAML (PT e EN, Q9)', () => {
  const pt = renderCabecalho(eco, 'pt', null);
  const en = renderCabecalho(eco, 'en', null);
  const rot = (h) => [...h.matchAll(/<li><a [^>]*>([^<]+)<\/a><\/li>/g)].map((m) => m[1]);
  assert.deepEqual(rot(pt), ['Início', 'Carreira', 'Conteúdos', 'Vídeos']);
  assert.deepEqual(rot(en), ['Home', 'Career', 'Content', 'Videos']);
  assert.match(en, /aria-label="Site navigation"/);
  assert.equal(hrefEntrada(eco.entradas[1], 'en'), '/en/curriculo.html');
  assert.equal(hrefEntrada(eco.entradas[3], 'en'), '/videos.html', 'vídeos não têm gêmeo /en/');
});

test('RF-F1b-03 · área atual de cada tipo de página', () => {
  assert.deepEqual(areaDe('index.html', eco), { id: 'index', atual: 'page' });
  assert.deepEqual(areaDe('curriculo.html', eco), { id: 'curriculo', atual: 'page' });
  assert.deepEqual(areaDe('catalogo.html', eco), { id: 'catalogo', atual: 'page' });
  assert.deepEqual(areaDe('videos.html', eco), { id: 'videos', atual: 'page' });
  assert.deepEqual(areaDe('temas/engenharia-agentica.html', eco), { id: 'catalogo', atual: 'true' });
  assert.deepEqual(areaDe('videos/um-video.html', eco), { id: 'videos', atual: 'true' });
  assert.deepEqual(areaDe('life.html', eco), { id: 'curriculo', atual: 'true' });
  assert.deepEqual(areaDe('devin.html', eco), { id: 'catalogo', atual: 'true' });
  assert.equal(areaDe('privacidade.html', eco), null);
});

test('RF-F1b-17 · botão do celular: disclosure com aria-expanded e aria-controls', () => {
  const h = renderCabecalho(eco, 'pt', null);
  assert.match(h, /<button class="sh-botao" type="button" aria-expanded="false" aria-controls="sh-lista">Menu<\/button>/);
  assert.match(h, /<ul id="sh-lista"/);
  assert.doesNotMatch(h, /role="menu"/);
});

/** Lote L4 (F1b.5): as 9 páginas especiais (G-D). */
const L4 = ['know', 'sustentacao', 'proposta-engenharia-reversa', 'operacao-capital-cognitivo', 'boutique-empresarial-showcase', 'apresentacao', 'life', 'life3d', 'terminal-evolutivo'];

test('L4 · as 9 páginas especiais têm os marcadores', () => {
  const comMarca = new Set(planejar().map((p) => p.rel));
  assert.deepEqual(L4.map((s) => `${s}.html`).filter((r) => !comMarca.has(r)), []);
});

test('L4 · RF-F1b-06 · um só banner: um <header> de topo e nenhum role="banner" a mais', () => {
  for (const s of L4) {
    const html = readFileSync(join(ROOT, 'src', `${s}.html`), 'utf8');
    const corpo = html.slice(html.indexOf('<body'));
    const semAninhados = corpo.replace(/<(article|section|main|aside|nav)\b[\s\S]*?<\/\1>/g, '');
    assert.equal((semAninhados.match(/<header\b/g) || []).length, 1, `${s}: <header> de topo`);
    assert.equal((corpo.match(/role="banner"/g) || []).length, 0, `${s}: role="banner" explícito`);
  }
});

/* Evolução v2.0, lote 7: NAV-05 (caminho) e NAV-07 (PT/EN). */
const lerPagina = (rel) => readFileSync(join(ROOT, 'src', rel), 'utf8');
const decodifica = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"');

test('NAV-05 · toda página editorial mostra Conteúdos › tema principal, e só ela', () => {
  const erradas = [];
  for (const [slug, n] of Object.entries(eco.nodes)) {
    if (!existsSync(join(ROOT, 'src', `${slug}.html`))) continue;
    const nav = lerPagina(`${slug}.html`).match(/<nav class="sh-trilha"[\s\S]*?<\/nav>/)?.[0];
    if (!n.pillar || !n.temas?.length) { if (nav) erradas.push(`${slug}: não devia ter caminho`); continue; }
    if (!nav) { erradas.push(`${slug}: sem caminho`); continue; }
    const links = [...nav.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map((m) => [m[1], decodifica(m[2])]);
    assert.equal(links[0][1], 'Conteúdos', slug);
    assert.deepEqual(links.slice(1).map((l) => l[1]), n.temas.map((t) => temas[t].nome), `${slug}: temas na ordem do YAML`);
    for (const [href] of links.slice(1)) assert.ok(existsSync(join(ROOT, 'src', `${href.replace(/^\//, '').replace(/\.html$/, '')}.html`)), `${slug}: ${href} não existe`);
  }
  assert.deepEqual(erradas, []);
});

test('NAV-05 · o BreadcrumbList do JSON-LD usa o mesmo tema principal do caminho visível', () => {
  const erradas = [];
  for (const slug of Object.keys(eco.nodes)) {
    const tema = temaPrincipal(slug);
    if (!tema || !existsSync(join(ROOT, 'src', `${slug}.html`))) continue;
    const bloco = lerPagina(`${slug}.html`).match(/<!-- AEO:START[\s\S]*?<!-- AEO:END -->/)?.[0];
    if (!bloco) continue;
    const json = JSON.parse(bloco.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const lista = json['@graph'].find((x) => x['@type'] === 'BreadcrumbList').itemListElement;
    if (lista.length !== 4 || lista[2].name !== tema.nome || !lista[2].item.endsWith(`/temas/${tema.id}`)) erradas.push(slug);
    assert.deepEqual(lista.map((i) => i.position), lista.map((_, i) => i + 1), slug);
  }
  assert.deepEqual(erradas, []);
});

test('NAV-07 · o link de idioma só existe quando a página equivalente existe, e a volta fecha o par', () => {
  assert.equal(parDe('pagina.html', () => false), null, 'sem gêmeo, sem link');
  const comLink = planejar().map((p) => [p.rel, p.depois.match(/<a class="sh-idioma"[^>]*href="([^"]+)"/)?.[1]]);
  const quebrados = [];
  for (const [rel, href] of comLink) {
    const en = rel.startsWith('en/');
    const gemeo = en ? rel.slice(3) : `en/${rel}`;
    if (existsSync(join(ROOT, 'src', gemeo)) !== Boolean(href)) quebrados.push(`${rel}: ${href}`);
    if (!href) continue;
    const alvo = (href.replace(/^\//, '').replace(/\.html$/, '').replace(/\/$/, '') || 'index').replace(/^en$/, 'en/index');
    if (`${alvo}.html` !== gemeo) quebrados.push(`${rel}: ${href} não é ${gemeo}`);
  }
  assert.deepEqual(quebrados, []);
  assert.ok(comLink.filter(([, h]) => h).length > 60, 'a maior parte das páginas autorais tem par');
});

test('NAV-07 · o cabeçalho sem par não tem link de idioma', () => {
  assert.doesNotMatch(renderCabecalho(eco, 'pt', null), /sh-idioma/);
  assert.equal(renderTrilha(eco, temas, 'curriculo.html', { titulo: 'Carreira' }), '', 'trajetória fica fora da classificação editorial');
});
