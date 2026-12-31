/**
 * Página "Antes de construir, descubra: os riscos de produto de Marty Cagan".
 * Spec: docs/specs/pages/riscos-de-produto/SPEC.md (RF-rp-03, RF-rp-05, RF-rp-06, RF-rp-07).
 *
 * 1. Vídeo em fachada: nada do YouTube carrega até a pessoa clicar em "Assistir aqui".
 * 2. Recibo de risco e checklist: os campos são nativos e funcionam sem JavaScript.
 *    Este módulo só acrescenta os contadores e os botões de copiar e reiniciar.
 *    Nada é enviado nem gravado: o que a pessoa escreve fica na página aberta.
 * 3. Copiar a citação e o link; atalho "↑ Sumário" durante a leitura.
 */
import { contarRecibo, fraseRecibo, textoRecibo, contarChecklist, textoChecklist } from './riscos-de-produto.regras.js';

const URL_ARTIGO = 'https://mauricio.issei.com.br/riscos-de-produto';
const TITULO = 'Antes de construir, descubra: os riscos de produto de Marty Cagan e o papel do Product Discovery';

const reduzirMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const podeCopiar = () => !!navigator.clipboard?.writeText;

async function copiar(texto, botao, rotulo) {
  try {
    await navigator.clipboard.writeText(texto);
    botao.textContent = 'Copiado';
  } catch {
    botao.textContent = 'Não foi possível copiar';
  }
  setTimeout(() => { botao.textContent = rotulo; }, 2500);
}

function iniciarVideo() {
  const caixa = document.querySelector('.rp-yt[data-yt]');
  if (!caixa) return;
  const botao = caixa.querySelector('.rp-yt__play');
  botao.hidden = false;
  botao.addEventListener('click', () => {
    const quadro = document.createElement('iframe');
    quadro.src = `https://www.youtube-nocookie.com/embed/${caixa.dataset.yt}?autoplay=1&rel=0`;
    quadro.title = caixa.dataset.title;
    quadro.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    quadro.allowFullscreen = true;
    caixa.replaceChildren(quadro);
    caixa.scrollIntoView({ block: 'center', behavior: reduzirMovimento() ? 'auto' : 'smooth' });
    quadro.focus();
  });
}

function iniciarRecibo() {
  const raiz = document.querySelector('[data-recibo]');
  if (!raiz) return;
  const barra = raiz.nextElementSibling;
  const conta = barra.querySelector('[data-rec-conta]');
  const linhas = () => [...raiz.querySelectorAll('tbody tr')].map((tr) => ({
    risco: tr.querySelector('th').textContent.trim(),
    afirmacao: tr.querySelector('td').textContent.trim(),
    evidencia: tr.querySelector('[data-rec-ev]').value,
    classificacao: tr.querySelector('[data-rec-cl]').value,
  }));
  const atualizar = () => { conta.textContent = fraseRecibo(contarRecibo(linhas())); };
  raiz.addEventListener('change', atualizar);
  barra.hidden = false;
  atualizar();
  const botao = barra.querySelector('[data-rec-copiar]');
  if (podeCopiar()) botao.addEventListener('click', () => copiar(textoRecibo(linhas()), botao, 'Copiar o registro de riscos'));
  else botao.hidden = true;
}

function iniciarChecklist() {
  const raiz = document.querySelector('[data-checklist]');
  if (!raiz) return;
  const caixas = [...raiz.querySelectorAll('[data-check]')];
  const barra = raiz.querySelector('.rp-check__barra');
  const conta = barra.querySelector('[data-check-conta]');
  const atualizar = () => { conta.textContent = contarChecklist(caixas.filter((c) => c.checked).length, caixas.length).frase; };
  raiz.addEventListener('change', atualizar);
  barra.querySelector('[data-check-reiniciar]').addEventListener('click', () => {
    caixas.forEach((c) => { c.checked = false; });
    atualizar();
    caixas[0]?.focus();
  });
  const botao = barra.querySelector('[data-check-copiar]');
  const grupos = () => [...raiz.querySelectorAll('fieldset')].map((f) => ({
    grupo: f.querySelector('legend').textContent.trim(),
    itens: [...f.querySelectorAll('li')].map((li) => ({ texto: li.textContent.trim(), marcado: li.querySelector('input').checked })),
  }));
  if (podeCopiar()) botao.addEventListener('click', () => copiar(textoChecklist(grupos()), botao, 'Copiar o checklist'));
  else botao.hidden = true;
  barra.hidden = false;
  atualizar();
}

function iniciarCompartilhar() {
  const raiz = document.querySelector('[data-compartilhar]');
  if (!raiz) return;
  const aviso = raiz.querySelector('[data-aviso]');
  const textos = { citacao: () => document.getElementById('citacao-apa').textContent.trim(), link: () => URL_ARTIGO };
  const mensagens = { citacao: 'Citação copiada.', link: 'Link copiado.' };
  if (podeCopiar()) {
    raiz.querySelectorAll('[data-copiar]').forEach((b) => {
      b.hidden = false;
      b.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(textos[b.dataset.copiar]());
          aviso.textContent = mensagens[b.dataset.copiar];
        } catch {
          aviso.textContent = 'Não foi possível copiar. Selecione o texto e copie manualmente.';
        }
      });
    });
  }
  const partilhar = raiz.querySelector('[data-partilhar]');
  if (navigator.share && partilhar) {
    partilhar.hidden = false;
    partilhar.addEventListener('click', () => { navigator.share({ title: TITULO, url: URL_ARTIGO }).catch(() => {}); });
  }
}

function iniciarAtalhoSumario() {
  const atalho = document.querySelector('[data-ir-sumario]');
  const artigo = document.getElementById('artigo');
  const sumario = artigo?.querySelector('.rp-sumario');
  if (!atalho || !artigo || !sumario || !('IntersectionObserver' in window)) return;
  const atual = atalho.querySelector('[data-secao-atual]');
  const titulos = [...artigo.querySelectorAll('h2[id^="art-"]')];
  let dentroDoArtigo = false;
  let sumarioVisivel = true;
  // O aviso de cookies ocupa o rodapé da janela: enquanto ele está aberto, o atalho não aparece.
  const avisoAberto = () => { const b = document.querySelector('.cc-banner'); return !!b && b.offsetParent !== null; };
  const mostrar = () => { atalho.hidden = !dentroDoArtigo || sumarioVisivel || avisoAberto(); };
  new IntersectionObserver(([e]) => { dentroDoArtigo = e.isIntersecting; mostrar(); }).observe(artigo);
  new IntersectionObserver(([e]) => { sumarioVisivel = e.isIntersecting; mostrar(); }).observe(sumario);
  const marcar = () => {
    let ultimo = null;
    for (const h of titulos) if (h.getBoundingClientRect().top <= 120) ultimo = h;
    atual.textContent = ultimo ? ` · ${ultimo.textContent.trim()}` : '';
  };
  addEventListener('scroll', () => { marcar(); mostrar(); }, { passive: true });
  marcar();
}

iniciarVideo();
iniciarRecibo();
iniciarChecklist();
iniciarCompartilhar();
iniciarAtalhoSumario();
