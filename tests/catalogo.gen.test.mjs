/**
 * Catálogo gerado do YAML — INV-8 e o conteúdo das entradas.
 * Spec: docs/specs/arquitetura-informacao/SDD-F1-F1b.md (Parte 1, RF-F1-12 a RF-F1-18, §5;
 * Parte 8, RF-F8-03 a RF-F8-05 e RF-F8-08: os temas no lugar dos pilares) e evolução v2.0 (NAV-01,
 * CA-09 e CA-11: catálogo compacto, contagens e trilhas).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { loadEcossistema, ROOT, NATUREZAS, temasDoSite, validar } from '../scripts/catalogo/dados.mjs';
import { renderCatalogo, renderMd, extrair } from '../scripts/gen-catalogo.mjs';

const dados = loadEcossistema();
const { eco, temas } = dados;
const ler = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const html = ler('src/catalogo.html');
const bloco = extrair(html);

test('INV-8 · o catálogo entre os marcadores é igual à saída do gerador', () => {
  assert.ok(bloco !== null, 'marcadores CATALOGO ausentes');
  assert.equal(bloco, renderCatalogo(dados));
});

test('o catalogo.md é igual à saída do gerador', () => {
  assert.equal(ler('public/catalogo.md'), renderMd());
});

const secao = (id) => {
  const ini = bloco.indexOf(`<section id="${id}"`);
  assert.ok(ini >= 0, `seção ${id} ausente`);
  // A lista completa tem seções dentro; por isso o corte vai até a próxima seção de topo.
  const fim = bloco.indexOf('<section id="', ini + 1);
  return bloco.slice(ini, fim < 0 ? undefined : fim);
};
const itens = (html) => [...html.matchAll(/<li class="ct-item"><a href="([^"]+)" class="ct-link">([\s\S]*?)<\/li>/g)]
  .map((m) => ({ href: m[1], body: m[2] }));
const lista = itens(secao('lista'));
const carreira = itens(secao('trajetoria'));

test('CA-F1-02 · uma entrada por nó de pilar na lista completa; trajetória, currículo e vídeos na carreira', () => {
  // O esperado sai do YAML, não do gerador: página nova não muda este teste, omissão reprova.
  const comEntrada = (slugs) => slugs.filter((s) => eco.nodes[s].catalogo !== false).length;
  const nosPilares = comEntrada(eco.pillars.flatMap((p) => p.nodes));
  assert.ok(nosPilares > 0);
  assert.equal(lista.length, nosPilares);
  assert.equal(carreira.length, comEntrada(eco.trajetoria) + 2); // + currículo e vídeos
  for (const href of ['./curriculo.html', './life.html', './life3d.html', './terminal-evolutivo.html', '/videos.html']) {
    assert.ok(carreira.some((c) => c.href === href), `falta ${href} na trajetória`);
  }
});

test('todo nó com catálogo aparece uma vez; o par -artigo não aparece', () => {
  for (const [s, n] of Object.entries(eco.nodes)) {
    const vezes = [...lista, ...carreira].filter((c) => c.href === `./${n.file}`).length;
    assert.equal(vezes, n.catalogo === false ? 0 : 1, `${s}: ${vezes} entradas`);
  }
});

test('CA-F1-04 · toda entrada mostra o formato, a natureza, a descrição e os outros temas', () => {
  for (const [s, n] of Object.entries(eco.nodes)) {
    if (n.catalogo === false) continue;
    const c = [...lista, ...carreira].find((x) => x.href === `./${n.file}`);
    assert.ok(c.body.includes(`<span class="ct-meta">${n.kind} · Natureza: ${NATUREZAS[n.natureza]}`), `${s}: formato e natureza`);
    assert.ok(c.body.includes(esc(n.descricao).replace(/"/g, '&quot;')), `${s}: descrição`);
    const fora = eco.trajetoria.includes(s) ? n.temas ?? [] : (n.temas ?? []).slice(1);
    for (const t of fora) assert.ok(c.body.includes(temas[t].nome), `${s}: tema ${t}`);
  }
});

test('RF-F8-03/05 · os 10 temas, na ordem do total, com âncora, descrição e link para a página', () => {
  const grupos = temasDoSite(dados);
  assert.equal(grupos.length, Object.keys(temas).length);
  for (let i = 1; i < grupos.length; i++) assert.ok(grupos[i - 1].total >= grupos[i].total, 'ordem pelo total');
  const linhas = [...secao('temas').matchAll(/<li id="tema-([a-z-]+)"[^>]*><h3><a href="\/temas\/([a-z-]+)"[\s\S]*?<\/li>/g)];
  assert.deepEqual(linhas.map((m) => m[1]), grupos.map((g) => g.id));
  for (const [linha, ancora, destino] of linhas) {
    assert.equal(ancora, destino);
    assert.ok(linha.includes(esc(temas[ancora].resumo)), `${ancora}: descrição`);
  }
});

test('CA-09 · a contagem do catálogo é a da página do tema, e nenhum item se repete nela', () => {
  for (const id of Object.keys(temas)) {
    const pagina = ler(`src/temas/${id}.html`);
    const contagem = pagina.match(/<p class="meta">([^<]+)<\/p>/)[1];
    assert.ok(secao('temas').includes(`<p class="ct-meta">${contagem}</p>`), `${id}: "${contagem}" difere do catálogo`);
    const acervo = pagina.slice(pagina.indexOf('id="h-paginas"'), pagina.indexOf('id="h-vizinhos"'));
    const links = [...acervo.matchAll(/<h3><a (?:class="card-link" )?href="([^"]+)"/g)].map((m) => m[1].replace(/\.html$/, ''));
    assert.equal(new Set(links).size, links.length, `${id}: item repetido`);
    const [paginas, videos] = [/(\d+) páginas?/, /(\d+) vídeos?/].map((re) => Number(contagem.match(re)?.[1] ?? 0));
    assert.equal(links.length, paginas + videos, `${id}: a contagem não confere com a lista`);
  }
});

test('RF-F8-04 · cada entrada fica no grupo do tema principal', () => {
  const grupos = secao('lista').split('<section data-tema="').slice(1);
  for (const g of temasDoSite(dados)) {
    const grupo = grupos.find((x) => x.startsWith(`${g.id}"`)) ?? '';
    assert.deepEqual(itens(grupo).map((x) => x.href), g.principais.map((s) => `./${eco.nodes[s].file}`), g.id);
  }
});

test('CA-11 · as trilhas seguem a ordem do YAML e o tempo é a soma das páginas', () => {
  const blocos = secao('trilhas').split('<details ').slice(1);
  assert.equal(blocos.length, eco.trilhas.length);
  eco.trilhas.forEach((t, i) => {
    const passos = itens(blocos[i]);
    assert.deepEqual(passos.map((x) => x.href), t.itens.map((s) => `./${eco.nodes[s].file}`), t.id);
    const soma = passos.reduce((n, x) => n + Number(x.body.match(/(\d+) min<\/span>/)?.[1] ?? 0), 0);
    const [, h = 0, m = 0] = blocos[i].match(/leitura estimada: (?:(\d+) h ?)?(?:(\d+) min)?/);
    assert.equal(Number(h) * 60 + Number(m), soma, `${t.id}: total`);
  });
});

test('INV-9 · trilha com página inexistente, repetida ou fora do catálogo é recusada', () => {
  const com = (itensDaTrilha) => validar({ eco: { ...eco, trilhas: [{ id: 'x', titulo: 'X', itens: itensDaTrilha }] }, temas }).join();
  const [a, b] = eco.trilhas[0].itens;
  assert.equal(com([a, b]), '');
  assert.match(com([a, 'nao-existe']), /INV-9/);
  assert.match(com([a, a]), /item repetido/);
  assert.match(com([a, Object.keys(eco.nodes).find((s) => eco.nodes[s].catalogo === false)]), /INV-9/);
});

test('RF-F8-08 · nenhum nome de pilar no catálogo nem no .md', () => {
  const md = ler('public/catalogo.md');
  for (const p of eco.pillars) {
    for (const nome of [p.label, p.subtitle]) {
      // Só o nome inteiro conta: "O Método BMad V7" é título de vídeo, não o pilar "O Método".
      const inteiro = (s) => new RegExp(`${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?! \\p{Lu})`, 'u');
      assert.ok(!inteiro(esc(nome)).test(bloco) && !inteiro(nome).test(md), `pilar visível: ${nome}`);
    }
  }
  assert.doesNotMatch(html, /Mentalidade → Método/);
  assert.doesNotMatch(html, /class="journey-step"/);
});

const esc = (s) => s.replace(/&/g, '&amp;');
