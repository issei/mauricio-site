/**
 * Página "O que a frustração diante da IA revela sobre nós?".
 * Spec: docs/specs/pages/frustracao-diante-da-ia/SPEC.md (RF-fr-03, RF-fr-05).
 *
 * 1. Vídeo em fachada: nada do YouTube carrega até a pessoa clicar em "Assistir aqui".
 *    Sem JavaScript, o botão fica oculto e vale o link "Abrir no YouTube".
 * 2. Copiar a citação e o link; compartilhar pelo menu nativo do sistema, quando existe.
 *    Os botões só aparecem com JavaScript; os links de LinkedIn, WhatsApp e e-mail
 *    funcionam sem ele. Nada é enviado pela página.
 */
const URL_ARTIGO = 'https://mauricio.issei.com.br/frustracao-diante-da-ia';
const TITULO = 'O que a frustração diante da IA revela sobre nós?';

const reduzirMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function iniciarVideo() {
  const caixa = document.querySelector('.fr-yt[data-yt]');
  if (!caixa) return;
  const botao = caixa.querySelector('.fr-yt__play');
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

function iniciarCompartilhar() {
  const raiz = document.querySelector('[data-compartilhar]');
  if (!raiz) return;
  const aviso = raiz.querySelector('[data-aviso]');
  const textos = {
    citacao: () => document.getElementById('citacao-apa').textContent.trim(),
    link: () => URL_ARTIGO,
  };
  const mensagens = { citacao: 'Citação copiada.', link: 'Link copiado.' };

  if (navigator.clipboard?.writeText) {
    raiz.querySelectorAll('[data-copiar]').forEach((b) => {
      b.hidden = false;
      b.addEventListener('click', async () => {
        const tipo = b.dataset.copiar;
        try {
          await navigator.clipboard.writeText(textos[tipo]());
          aviso.textContent = mensagens[tipo];
        } catch {
          aviso.textContent = 'Não foi possível copiar. Selecione o texto e copie manualmente.';
        }
      });
    });
  }

  const partilhar = raiz.querySelector('[data-partilhar]');
  if (navigator.share && partilhar) {
    partilhar.hidden = false;
    partilhar.addEventListener('click', () => {
      navigator.share({ title: TITULO, url: URL_ARTIGO }).catch(() => {});
    });
  }
}

iniciarVideo();
iniciarCompartilhar();
