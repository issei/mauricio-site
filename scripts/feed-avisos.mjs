/**
 * feed-avisos.mjs — compara dois snapshots do feed e avisa WebSub e IndexNow.
 *
 * RF-FD-30: compara guid dos itens "antes" e "depois" e identifica os novos.
 * RF-FD-31: envia hub.mode=publish ao hub WebSub para cada feed com item novo.
 * RF-FD-32: a chave do IndexNow vem do arquivo público (sem segredo).
 * RF-FD-33: envia POST ao IndexNow com as URLs dos itens novos.
 * RF-FD-34: falha nos avisos vira ::warning:: e não reprova.
 * RF-FD-35: o log não imprime a chave além do nome do arquivo público.
 *
 * Uso (deploy.yml):
 *   node scripts/feed-avisos.mjs \
 *     --antes scripts/videos/feed-antes.xml \
 *     --depois public/feed.xml \
 *     --antes-en scripts/videos/feed-antes-en.xml \
 *     --depois-en public/en/feed.xml \
 *     --chave-arquivo public/<chave>.txt \
 *     --host mauricio.issei.com.br
 */

import { readFileSync, existsSync } from 'node:fs';

const HUB = 'https://pubsubhubbub.appspot.com/';
const INDEXNOW = 'https://api.indexnow.org/IndexNow';

/** Extrai os guids de um XML de feed RSS. Retorna Set<string>. */
export function extrairGuids(xml) {
  const guids = new Set();
  for (const m of xml.matchAll(/<guid[^>]*>([^<]+)<\/guid>/g)) {
    guids.add(m[1].trim());
  }
  return guids;
}

/** Extrai as URLs dos <link> dos itens com guid na lista. */
export function extrairLinks(xml, guidsNovos) {
  if (!guidsNovos.size) return [];
  const links = [];
  // Cada <item> tem <link> e <guid>; pega o link que precede ou segue o guid.
  for (const item of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const corpo = item[1];
    const guidM = corpo.match(/<guid[^>]*>([^<]+)<\/guid>/);
    if (!guidM || !guidsNovos.has(guidM[1].trim())) continue;
    const linkM = corpo.match(/<link>([^<]+)<\/link>/);
    if (linkM) links.push(linkM[1].trim());
  }
  return links;
}

/**
 * Calcula quais itens são novos comparando antes (pode ser ausente) e depois.
 * Se "antes" não existe, todos os itens do "depois" são considerados novos
 * (primeira publicação — RF-FD-30 aceita esse comportamento).
 */
export function itensNovos(xmlAntes, xmlDepois) {
  const depois = extrairGuids(xmlDepois);
  if (!xmlAntes) return depois;
  const antes = extrairGuids(xmlAntes);
  return new Set([...depois].filter((g) => !antes.has(g)));
}

/** Avisa o hub WebSub (RF-FD-31). Retorna a resposta HTTP ou null em caso de erro. */
export async function avisarWebSub(feedUrl) {
  const body = new URLSearchParams({ 'hub.mode': 'publish', 'hub.url': feedUrl });
  try {
    const r = await fetch(HUB, { method: 'POST', body, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    return r;
  } catch (e) {
    return null;
  }
}

/** Avisa o IndexNow (RF-FD-33). Retorna a resposta HTTP ou null em caso de erro. */
export async function avisarIndexNow(host, chave, urls) {
  if (!urls.length) return null;
  const payload = { host, key: chave, keyLocation: `https://${host}/${chave}.txt`, urlList: urls };
  try {
    const r = await fetch(INDEXNOW, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
    return r;
  } catch (e) {
    return null;
  }
}

function lerOpcional(caminho) {
  if (!caminho || !existsSync(caminho)) return null;
  return readFileSync(caminho, 'utf8');
}

function warn(msg) {
  console.log(`::warning::${msg}`);
}

/** Ponto de entrada CLI. */
export async function main(argv = process.argv.slice(2)) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) args[argv[i].replace(/^--/, '')] = argv[i + 1];

  const { antes, depois, 'antes-en': antesEn, 'depois-en': depoisEn, 'chave-arquivo': chaveArq, host } = args;

  if (!depois || !depoisEn || !host) {
    console.error('feed-avisos: --depois, --depois-en e --host são obrigatórios.');
    process.exit(1);
  }

  const xmlAntes = lerOpcional(antes);
  const xmlDepois = readFileSync(depois, 'utf8');
  const xmlAntesEn = lerOpcional(antesEn);
  const xmlDepoisEn = readFileSync(depoisEn, 'utf8');

  const novosPt = itensNovos(xmlAntes, xmlDepois);
  const novosEn = itensNovos(xmlAntesEn, xmlDepoisEn);

  const feedPt = `https://${host}/feed.xml`;
  const feedEn = `https://${host}/en/feed.xml`;

  // WebSub
  for (const [feedUrl, novos] of [[feedPt, novosPt], [feedEn, novosEn]]) {
    if (!novos.size) {
      console.log(`feed-avisos: WebSub ${feedUrl} — sem itens novos, sem aviso.`);
      continue;
    }
    const r = await avisarWebSub(feedUrl);
    if (!r) {
      warn(`WebSub ${feedUrl} — falha de rede`);
    } else if (r.ok) {
      console.log(`feed-avisos: WebSub ${feedUrl} → ${r.status}`);
    } else {
      warn(`WebSub ${feedUrl} → ${r.status}`);
    }
  }

  // IndexNow
  if (!chaveArq || !existsSync(chaveArq)) {
    if (chaveArq) warn(`IndexNow — arquivo de chave não encontrado: ${chaveArq}`);
    return;
  }
  const chave = readFileSync(chaveArq, 'utf8').trim();
  // RF-FD-35: imprime só o nome do arquivo, não a chave.
  console.log(`feed-avisos: IndexNow usando chave de ${chaveArq}`);

  const urls = [
    ...extrairLinks(xmlDepois, novosPt),
    ...extrairLinks(xmlDepoisEn, novosEn),
  ];

  if (!urls.length) {
    console.log('feed-avisos: IndexNow — sem URLs novas, sem aviso.');
    return;
  }

  const r = await avisarIndexNow(host, chave, urls);
  if (!r) {
    warn('IndexNow — falha de rede');
  } else if (r.status === 200 || r.status === 202) {
    console.log(`feed-avisos: IndexNow → ${r.status} (${urls.length} URL(s))`);
  } else {
    warn(`IndexNow → ${r.status}`);
  }
}

if (import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  main();
}
