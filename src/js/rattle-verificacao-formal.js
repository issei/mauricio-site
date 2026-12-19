/**
 * Página "Rattle: da especificação formal aos bytes de um executável".
 * Spec: docs/specs/pages/rattle-verificacao-formal/SPEC.md (RF-ra-03, RF-ra-05, RF-ra-07, RF-ra-08).
 *
 * 1. Vídeo em fachada: nada do YouTube carrega até a pessoa clicar em "Assistir aqui".
 *    Sem JavaScript, o botão fica oculto e vale o link "Abrir no YouTube".
 * 2. Copiar a citação e o link; compartilhar pelo menu nativo do sistema, quando existe.
 *    Os botões só aparecem com JavaScript; os links de LinkedIn, WhatsApp e e-mail
 *    funcionam sem ele. Nada é enviado pela página.
 * 3. Atalho "↑ Sumário" durante a leitura do artigo, com o nome da seção atual.
 *    Sem JavaScript, o atalho fica oculto e o sumário continua no início do artigo.
 * 4. Botão "Copiar o código" em cada exemplo do artigo (oculto sem JavaScript).
 */
const URL_ARTIGO = 'https://mauricio.issei.com.br/rattle-verificacao-formal';
const TITULO = 'Rattle: da especificação formal aos bytes de um executável';

const reduzirMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function iniciarVideo() {
  const caixa = document.querySelector('.ra-yt[data-yt]');
  if (!caixa) return;
  const botao = caixa.querySelector('.ra-yt__play');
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

function iniciarAtalhoSumario() {
  const atalho = document.querySelector('[data-ir-sumario]');
  const artigo = document.getElementById('artigo');
  const sumario = artigo?.querySelector('.ra-sumario');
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

  // A seção atual é a última cujo título já passou do topo da janela.
  const marcar = () => {
    let ultimo = null;
    for (const h of titulos) if (h.getBoundingClientRect().top <= 120) ultimo = h;
    atual.textContent = ultimo ? ` · ${ultimo.textContent.trim()}` : '';
  };
  addEventListener('scroll', () => { marcar(); mostrar(); }, { passive: true });
  marcar();
}

function iniciarCopiarCodigo() {
  if (!navigator.clipboard?.writeText) return;
  const aviso = document.querySelector('[data-aviso]');
  document.querySelectorAll('[data-copiar-codigo]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', async () => {
      const codigo = b.closest('.ra-codigo').querySelector('code').textContent;
      try {
        await navigator.clipboard.writeText(codigo);
        b.textContent = 'Código copiado';
      } catch {
        b.textContent = 'Não foi possível copiar';
      }
      setTimeout(() => { b.textContent = 'Copiar o código'; }, 2500);
      if (aviso) aviso.textContent = '';
    });
  });
}

iniciarVideo();
iniciarCopiarCodigo();
iniciarCompartilhar();
iniciarAtalhoSumario();
