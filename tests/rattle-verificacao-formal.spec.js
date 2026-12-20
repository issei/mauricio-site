import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { expectNoSeriousA11yViolations } from './_helpers/axe.js';

/*
 * Suíte da página "Rattle: da especificação formal aos bytes de um executável".
 * Spec: docs/specs/pages/rattle-verificacao-formal/SPEC.md
 *
 * O que ela protege, além do smoke:
 * - RF-ra-01: o texto do artigo é o da fonte (content/artigos/), sem cortes.
 *   O diagrama Mermaid da fonte vira a Figura 1, em HTML.
 * - RF-ra-02: toda citação [n] leva a uma das 7 fontes, e toda fonte é citada.
 * - RF-ra-03: o vídeo só carrega o YouTube depois do clique.
 * - RF-ra-05: as figuras têm título e texto real (nada de texto só dentro de SVG).
 * - RF-ra-06: as afirmações dos slides que o artigo não sustenta não aparecem.
 */

const PATH = '/rattle-verificacao-formal.html';
const FONTE = readFileSync(new URL('../content/artigos/rattle-verificacao-formal.md', import.meta.url), 'utf8');

test.describe('Rattle — página do artigo', () => {
  test('carrega, um único H1, canonical e descrição', async ({ page }) => {
    const res = await page.goto(PATH);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Rattle/);
    await expect(page.locator('h1')).toHaveCount(1);
    const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
    expect(canonical).toContain('rattle-verificacao-formal');
    const desc = await page.getAttribute('meta[name="description"]', 'content');
    expect(desc?.length).toBeGreaterThan(50);
    expect(desc?.length).toBeLessThanOrEqual(160);
  });

  test('o artigo completo está na página: Resumo, 7 seções, Conclusão e fontes', async ({ page }) => {
    await page.goto(PATH);
    const artigo = page.locator('#artigo');
    await expect(artigo.locator('h2[id^="art-"]')).toHaveCount(10);
    await expect(artigo.locator('h3[id^="art-"]')).toHaveCount(19);
    await expect(artigo.locator('#figura-1')).toHaveCount(1);
    await expect(artigo.locator('.ra-codigo')).toHaveCount(3);
  });

  test('o texto do artigo é o da fonte, palavra por palavra', async ({ page }) => {
    await page.goto(PATH);
    const texto = await page.evaluate(() => {
      const a = document.querySelector('#artigo').cloneNode(true);
      a.querySelectorAll('.ra-sumario, .ra-artigo__cab, .ra-citar, [data-fig-conteudo], .ra-fig__t, .ra-fig__nota, .ra-codigo__rot, .ra-codigo__copiar, svg')
        .forEach((n) => n.remove());
      const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
      const partes = [];
      while (w.nextNode()) partes.push(w.currentNode.nodeValue);
      return partes.join(' ');
    });
    const fonte = FONTE.slice(FONTE.indexOf('## Resumo'))
      .replace(/```mermaid[\s\S]*?```/, ' ')
      .replace(/^```\w+$/gm, ' ')
      .replace(/\]\(https?:[^)]+\)/g, ']')
      .replace(/^\s*\d+\.\s/gm, ' ');
    const palavras = (s) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
    expect(palavras(texto)).toEqual(palavras(fonte));
  });

  test('citações e fontes batem nos dois sentidos (7 fontes)', async ({ page }) => {
    await page.goto(PATH);
    const refs = await page.locator('#artigo .ra-refs > li[id^="ref-"]').evaluateAll((li) => li.map((l) => l.id));
    expect(refs).toHaveLength(7);
    const alvos = await page.locator('a.ra-cit').evaluateAll((a) => a.map((x) => x.getAttribute('href').slice(1)));
    for (const alvo of alvos) expect(refs, `citação sem fonte: ${alvo}`).toContain(alvo);
    for (const ref of refs) expect(alvos, `fonte nunca citada: ${ref}`).toContain(ref);
    const links = await page.locator('#artigo .ra-refs a').evaluateAll((a) => a.map((x) => x.href));
    for (const l of links) expect(l).toMatch(/^https:\/\/github\.com\/anthropics\/rattle\/blob\/3237c1496bb7566637d2bacf51c67d8c984d4e56\//);
  });

  test('figuras: título, texto real e SVG só decorativo (RF-ra-05)', async ({ page }) => {
    await page.goto(PATH);
    const figuras = page.locator('figure.ra-fig');
    await expect(figuras).toHaveCount(9);
    for (const f of await figuras.all()) {
      const rotulo = await f.getAttribute('aria-labelledby');
      await expect(page.locator(`#${rotulo}`)).not.toBeEmpty();
    }
    const svgs = await page.locator('main svg').evaluateAll((s) => s.map((x) => x.getAttribute('aria-hidden')));
    expect(svgs.length).toBeGreaterThan(0);
    for (const a of svgs) expect(a).toBe('true');
    await expect(page.locator('#fig-cadeia .ra-elo')).toHaveCount(5);
    // A leitura do contrato é confiada; só as provas são verificadas pelo AnTT.
    const contrato = page.locator('#fig-cadeia .ra-elo', { hasText: 'Contratos' });
    await expect(contrato).toHaveClass(/ra-elo--confiado/);
    await expect(page.locator('#fig-cadeia .ra-elo--verificado')).toContainText('provas');
    await expect(page.locator('#fig-tcb li')).toHaveCount(7);
  });

  test('nenhuma afirmação descartada dos slides aparece (RF-ra-06)', async ({ page }) => {
    await page.goto(PATH);
    const texto = (await page.locator('main').innerText()).toLowerCase();
    for (const termo of ['inquebrável', 'elimina completamente', '1,4 gb', '230.000', '230 mil', '1,5x', '1.5x', '100% verificado', 'visão inevitável', 'research labs']) {
      expect(texto, termo).not.toContain(termo);
    }
  });

  test('áudio com controles, aviso de IA e link de download', async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator('#ouvir audio')).toHaveAttribute('controls', '');
    await expect(page.locator('#ouvir')).toContainText('NotebookLM');
    await expect(page.locator('#ouvir a[download]')).toHaveAttribute('href', /\.m4a$/);
  });

  test('vídeo em fachada: o YouTube só carrega depois do clique', async ({ page }) => {
    await page.goto(PATH);
    const caixa = page.locator('#assistir .ra-yt');
    await expect(caixa.locator('iframe')).toHaveCount(0);
    await caixa.locator('.ra-yt__play').click();
    await expect(caixa.locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/SX_bgp6Dpxw/);
  });

  test('atalho de volta ao sumário aparece só durante a leitura (RF-ra-08)', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('consent_v', JSON.stringify({ v: '2.0', ts: 'x', categories: { necessary: true }, method: 'explicit' })));
    await page.goto(PATH);
    const atalho = page.locator('[data-ir-sumario]');
    await expect(atalho).toBeHidden();
    await page.locator('#art-5-modelo-de-ameacas-base-confiavel-e-limitacoes').scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 400);
    await expect(atalho).toBeVisible();
    await expect(atalho).toContainText(/Sumário · 5\./);
    await atalho.click();
    await expect(page.locator('#ra-sumario-t')).toBeInViewport();
  });

  test('revisão 2026-12-19: terminação, axiomas, sumário, fontes fixadas e VideoObject', async ({ page }) => {
    await page.goto(PATH);
    const artigo = page.locator('#artigo');
    await expect(artigo).toContainText('Terminar não significa concluir com sucesso');
    await expect(artigo).toContainText('Um único axioma falso anula todas as garantias do veredito');
    // Sumário sem numeração automática: os títulos já trazem o número.
    const lista = page.locator('.ra-sumario > ul');
    await expect(lista).toHaveCount(1);
    expect(await lista.evaluate((el) => getComputedStyle(el).listStyleType)).toBe('none');
    // Toda referência ao GitHub do Rattle aponta para um commit, nunca para main.
    const hrefs = await page.locator('a[href*="github.com/anthropics/rattle"]').evaluateAll((as) => as.map((a) => a.href));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const h of hrefs) expect(h).toMatch(/\/blob\/3237c1496bb7566637d2bacf51c67d8c984d4e56\//);
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
    const video = ld['@graph'].find((n) => n['@type'] === 'VideoObject');
    expect(video).toMatchObject({ uploadDate: '2026-12-19', duration: 'PT9M25S', embedUrl: 'https://www.youtube-nocookie.com/embed/SX_bgp6Dpxw' });
    expect(video.thumbnailUrl.length).toBeGreaterThan(0);
  });

  test('sem rolagem horizontal em 360 px (RF-ra-09)', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(PATH);
    const largura = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(largura).toBeLessThanOrEqual(360);
  });

  test('sem violações sérias de acessibilidade (axe)', async ({ page }) => {
    await page.goto(PATH);
    await expectNoSeriousA11yViolations(page);
  });
});
