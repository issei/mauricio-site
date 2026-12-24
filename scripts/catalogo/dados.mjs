/*
 * Leitura e validação de specs/ecosystem.nav.yaml (2.0.0), a fonte única da
 * lista de conteúdos do site. Spec: docs/specs/arquitetura-informacao/SDD-F1-F1b.md
 * (Parte 1, §3).
 *
 * Quem usa: scripts/gen-catalogo.mjs (catálogo e catalogo.md), scripts/gen-cabecalho.mjs,
 * scripts/seo/pages.mjs (seções do catalogo.md) e os testes do esquema.
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { KINDS } from '../editorial/editorial.data.mjs';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const YAML_PATH = join(ROOT, 'specs/ecosystem.nav.yaml');
export const SITE = 'https://mauricio.issei.com.br';

/** Natureza (D5): chave do YAML → rótulo por extenso. */
export const NATUREZAS = {
  experiencia: 'Experiência',
  estudo: 'Estudo',
  proposta: 'Proposta',
  experimento: 'Experimento',
  referencia: 'Referência',
};

export { KINDS };

/** Lê o YAML e o vocabulário de temas. Síncrono: pages.mjs é um módulo de dados. */
export function loadEcossistema() {
  const eco = YAML.parse(readFileSync(YAML_PATH, 'utf8'));
  const temas = YAML.parse(readFileSync(join(ROOT, 'content/temas.yml'), 'utf8'));
  return { eco, temas };
}

/** Título do cartão: cartao_titulo, senão o rótulo curto, senão o título. */
export const cardTitle = (n) => n.cartao_titulo || n.label || n.title;


/** href relativo à base (D-05), salvo os absolutos previstos. */
export const hrefOf = (eco, file) => (file.startsWith('/') ? file : `${eco.meta.canonical_base}${file}`);

/** URL pública sem extensão (padrão do site para o .md e o JSON-LD). */
export const publicUrl = (file) => {
  const slug = file.replace(/^\//, '').replace(/\.html$/, '');
  return slug === 'index' ? `${SITE}/` : `${SITE}/${slug}`;
};

/**
 * Confere as invariantes que dependem só do YAML e dos temas (INV-1, 2, 4, 5, 6).
 * INV-3 e INV-7 dependem do disco e do SEO; ficam no teste do esquema.
 * Devolve a lista de erros (vazia = válido).
 */
export function validar({ eco, temas }) {
  const erros = [];
  const nodes = eco.nodes || {};
  const slugs = new Set(Object.keys(nodes));

  // INV-2
  const ids = (eco.pillars || []).map((p) => p.id);
  if (JSON.stringify(ids) !== JSON.stringify(['p1', 'p2', 'p3', 'p4'])) erros.push(`INV-2: pilares ${ids.join(',')}`);
  (eco.pillars || []).forEach((p, i) => { if (p.order !== i + 1) erros.push(`INV-2: ${p.id} com order ${p.order}`); });

  // INV-1 e coerência pilar ↔ nó
  const emPilar = new Map();
  for (const p of eco.pillars || []) {
    for (const s of p.nodes) {
      if (!slugs.has(s)) erros.push(`INV-1: ${s} (em ${p.id}) não existe em nodes`);
      if (emPilar.has(s)) erros.push(`INV-1: ${s} em dois pilares`);
      emPilar.set(s, p.id);
      if (nodes[s] && nodes[s].pillar !== p.id) erros.push(`${s}: pillar ${nodes[s].pillar} mas listado em ${p.id}`);
    }
  }
  const trajetoria = eco.trajetoria || [];
  for (const s of trajetoria) {
    if (!slugs.has(s)) erros.push(`trajetoria: ${s} não existe em nodes`);
    if (nodes[s]?.pillar) erros.push(`trajetoria: ${s} não pode ter pilar`);
  }
  for (const s of slugs) {
    if (!emPilar.has(s) && !trajetoria.includes(s)) erros.push(`${s}: nó fora de pilar e de trajetoria`);
  }

  // INV-4
  for (const c of eco.crosslinks || []) {
    if (!slugs.has(c.from)) erros.push(`INV-4: crosslink from ${c.from}`);
    if (!slugs.has(c.to)) erros.push(`INV-4: crosslink to ${c.to}`);
  }

  // INV-9 (evolução v2.0, §7.2)
  const vistas = new Set();
  for (const t of eco.trilhas || []) {
    if (!t.id || !t.titulo || vistas.has(t.id)) erros.push(`INV-9: trilha sem id, sem título ou repetida: ${t.id}`);
    vistas.add(t.id);
    const itens = t.itens || [];
    if (itens.length < 2 || itens.length > 6) erros.push(`INV-9: ${t.id}: ${itens.length} itens (esperado 2 a 6)`);
    if (new Set(itens).size !== itens.length) erros.push(`INV-9: ${t.id}: item repetido`);
    for (const s of itens) if (!slugs.has(s) || nodes[s].catalogo === false) erros.push(`INV-9: ${t.id}: ${s} não é um nó com cartão`);
  }

  // INV-5
  const absolutosPrevistos = new Set(['/videos.html']);
  const files = [...Object.values(nodes).map((n) => n.file), ...(eco.entradas || []).map((e) => e.file)];
  for (const f of files) {
    if (f.startsWith('/') && !absolutosPrevistos.has(f)) erros.push(`INV-5: href absoluto não previsto ${f}`);
    if (/^https?:/.test(f)) erros.push(`INV-5: URL absoluta ${f}`);
  }

  // INV-6 e campos obrigatórios (RF-F1-05)
  for (const [s, n] of Object.entries(nodes)) {
    for (const campo of ['file', 'title', 'blurb', 'kind', 'natureza', 'temas']) {
      if (n[campo] === undefined) erros.push(`${s}: falta ${campo}`);
    }
    if (n.catalogo !== false && !n.descricao) erros.push(`${s}: falta descricao`);
    if (n.blurb && n.blurb.length > 60) erros.push(`${s}: blurb com ${n.blurb.length} caracteres (máx. 60)`);
    if (n.kind && !KINDS.includes(n.kind)) erros.push(`INV-6: ${s}: formato fora de KINDS: ${n.kind}`);
    if (n.natureza && !NATUREZAS[n.natureza]) erros.push(`INV-6: ${s}: natureza inválida: ${n.natureza}`);
    const t = n.temas || [];
    const [min, max] = trajetoria.includes(s) ? [0, 3] : [1, 3];
    if (t.length < min || t.length > max) erros.push(`INV-6: ${s}: ${t.length} temas (esperado ${min} a ${max})`);
    for (const k of t) if (!temas[k]) erros.push(`INV-6: ${s}: tema desconhecido ${k}`);
    if (n.par && !slugs.has(n.par)) erros.push(`${s}: par ${n.par} não existe`);
    if (n.selo && !['sobe', 'desce'].includes(n.selo.direcao)) erros.push(`${s}: selo.direcao inválida`);
  }

  // Entradas (RF-F1-03)
  const ent = (eco.entradas || []).map((e) => e.id);
  if (JSON.stringify(ent) !== JSON.stringify(['index', 'curriculo', 'catalogo', 'videos'])) erros.push(`entradas: ${ent.join(',')}`);
  for (const e of eco.entradas || []) {
    for (const campo of ['file', 'label', 'label_en']) if (!e[campo]) erros.push(`entrada ${e.id}: falta ${campo}`);
  }
  return erros;
}

/**
 * Os temas como o visitante os vê (SDD Parte 8, RF-F8-03/04): um grupo por tema de
 * content/temas.yml, ordenado pelo total de conteúdos (decrescente) e, no empate, pela ordem
 * do temas.yml. `principais` = nós com cartão neste tema (primeiro tema da lista, fora da
 * trajetória e dos nós sem cartão); `secundarios` = os demais nós que citam o tema.
 */
export function temasDoSite({ eco, temas } = loadEcossistema()) {
  const nos = Object.entries(eco.nodes).filter(([, n]) => n.catalogo !== false);
  const naTrajetoria = new Set(eco.trajetoria);
  return Object.entries(temas)
    .map(([id, t], ordem) => {
      const com = nos.filter(([, n]) => n.temas?.includes(id));
      const principais = com.filter(([s, n]) => n.temas[0] === id && !naTrajetoria.has(s)).map(([s]) => s);
      const secundarios = com.map(([s]) => s).filter((s) => !principais.includes(s));
      return { id, nome: t.nome, resumo: t.resumo, principais, secundarios, total: com.length, ordem };
    })
    .sort((a, b) => b.total - a.total || a.ordem - b.ordem);
}

/** Seções do public/catalogo.md (mdSections de pages.mjs), na ordem do catálogo. */
export function catalogoMdSections({ eco, temas } = loadEcossistema()) {
  const item = (titulo, file, descricao) => `- [${titulo}](${publicUrl(file)}) — ${descricao}`;
  // F4b (RF-F4-08): o item de um nó diz a natureza antes do texto do cartão.
  const itemNo = (n) => item(cardTitle(n), n.file, `*${NATUREZAS[n.natureza]}.* ${n.descricao}`);
  const secs = [{
    h: 'Como os conteúdos estão organizados',
    body: 'Por tema, do tema com mais conteúdos para o com menos. Cada conteúdo aparece uma vez, no seu ' +
      'tema principal, com a natureza (Experiência, Estudo, Proposta, Experimento ou Referência). No fim, ' +
      'a carreira do autor e os vídeos do canal.',
  }];
  for (const t of temasDoSite({ eco, temas })) {
    const linhas = [t.resumo, ''];
    for (const s of t.principais) {
      const n = eco.nodes[s];
      // O par (ex.: a revisão completa de um resumo) não tem cartão; o .md liga os dois.
      const pares = Object.values(eco.nodes).filter((x) => x.par === s)
        .map((x) => ` Versão completa: [${x.title}](${publicUrl(x.file)}).`).join('');
      linhas.push(itemNo(n) + pares);
    }
    if (t.secundarios.length) {
      linhas.push('', `Também tratam deste tema: ${t.secundarios.map((s) => `[${cardTitle(eco.nodes[s])}](${publicUrl(eco.nodes[s].file)})`).join(', ')}.`);
    }
    linhas.push('', `Artigos e vídeos deste tema: ${SITE}/temas/${t.id}`);
    secs.push({ h: t.nome, body: linhas.join('\n') });
  }
  const ent = Object.fromEntries(eco.entradas.map((e) => [e.id, e]));
  const linhas = ['A carreira profissional, as narrativas pessoais e os vídeos do canal.', ''];
  linhas.push(item(ent.curriculo.titulo, ent.curriculo.file, ent.curriculo.descricao));
  for (const s of eco.trajetoria) linhas.push(itemNo(eco.nodes[s]));
  linhas.push(item(ent.videos.titulo, ent.videos.file, ent.videos.descricao));
  secs.push({ h: 'Carreira e vídeos', body: linhas.join('\n') });
  return secs;
}

let lido;
/** Tema principal da página editorial: o primeiro da lista `temas` do nó. null na trajetória e fora do YAML (NAV-05). */
export function temaPrincipal(slug, dados = (lido ??= loadEcossistema())) {
  const n = dados.eco.nodes[slug];
  const id = n?.pillar && n.temas?.[0];
  return id ? { id, nome: dados.temas[id].nome } : null;
}
