import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { expectNoSeriousA11yViolations } from './_helpers/axe.js';

/*
 * Página /riscos-de-produto. Spec: docs/specs/pages/riscos-de-produto/SPEC.md
 * - RF-rp-01: o texto do artigo é o da fonte (content/artigos/), palavra por palavra.
 * - RF-rp-02: toda citação [n] leva a uma das 8 fontes, e toda fonte é citada.
 * - RF-rp-03: o vídeo só carrega o YouTube depois do clique.
 * - RF-rp-04: nenhum resto da exportação do rascunho.
 * - RF-rp-05 e RF-rp-06: checklist e recibo de risco, com campos nativos.
 * - RF-rp-08: teclado, 320 px e axe.
 */

const PATH = '/riscos-de-produto.html';
const FONTE = readFileSync(new URL('../content/artigos/riscos-de-produto.md', import.meta.url), 'utf8');

test.describe('riscos-de-produto', () => {
  test('carrega, com um único h1, canonical e descrição', async ({ page }) => {
    const res = await page.goto(PATH);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://mauricio.issei.com.br/riscos-de-produto');
    const desc = await page.getAttribute('meta[name="description"]', 'content');
    expect(desc?.length).toBeGreaterThanOrEqual(50);
    expect(desc?.length).toBeLessThanOrEqual(160);
  });

  test('o texto do artigo é o da fonte, palavra por palavra (RF-rp-01)', async ({ page }) => {
    await page.goto(PATH);
    const texto = await page.evaluate(() => {
      const a = document.querySelector('#artigo').cloneNode(true);
      a.querySelectorAll('.rp-sumario, .rp-artigo__cab, .rp-citar, [data-ui], .rp-refs a').forEach((n) => n.remove());
      const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
      const partes = [];
      while (w.nextNode()) partes.push(w.currentNode.nodeValue);
      return partes.join(' ');
    });
    const fonte = FONTE.slice(FONTE.indexOf('## 1.'))
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/^\s*\d+\.\s/gm, ' ');
    const palavras = (s) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
    expect(palavras(texto)).toEqual(palavras(fonte));
  });

  test('citações e fontes batem nos dois sentidos (RF-rp-02)', async ({ page }) => {
    await page.goto(PATH);
    const refs = await page.locator('#artigo .rp-refs > li[id^="ref-"]').evaluateAll((li) => li.map((l) => l.id));
    expect(refs).toHaveLength(8);
    const alvos = await page.locator('a.rp-cit').evaluateAll((a) => a.map((x) => x.getAttribute('href').slice(1)));
    for (const alvo of alvos) expect(refs, `citação sem fonte: ${alvo}`).toContain(alvo);
    for (const ref of refs) expect(alvos, `fonte nunca citada: ${ref}`).toContain(ref);
  });

  test('sem restos da exportação do rascunho (RF-rp-04)', async ({ page }) => {
    await page.goto(PATH);
    const html = await page.content();
    expect(html).not.toContain('utm_source');
    expect(html).not.toContain('google.com/s2/favicons');
    const corpo = await page.locator('main').innerText();
    expect(corpo).not.toMatch(/(Productboard|Silicon Valley Product Group|Specky|Atlassian|Gestão de Produto)\+\d/);
  });

  test('o vídeo só carrega o YouTube depois do clique (RF-rp-03)', async ({ page }) => {
    const pedidos = [];
    page.on('request', (r) => { if (/youtube(-nocookie)?\.com/.test(r.url())) pedidos.push(r.url()); });
    await page.goto(PATH);
    await expect(page.locator('#assistir iframe')).toHaveCount(0);
    expect(pedidos).toHaveLength(0);
    await expect(page.locator('#assistir a[href="https://www.youtube.com/watch?v=QLYcXsNomYM"]')).toHaveCount(1);
    await page.locator('.rp-yt__play').click();
    await expect(page.locator('#assistir iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/QLYcXsNomYM/);
  });

  test('checklist: 18 caixas com rótulo, contador e reiniciar (RF-rp-05)', async ({ page }) => {
    await page.goto(PATH);
    const caixas = page.locator('[data-checklist] input[type="checkbox"]');
    await expect(caixas).toHaveCount(18);
    const conta = page.locator('[data-check-conta]');
    await expect(conta).toHaveText('Itens verificados: 0 de 18 (0%).');
    await page.getByLabel('O resultado desejado está claramente definido.').check();
    await page.getByLabel('A usabilidade foi investigada.').check();
    await expect(conta).toHaveText('Itens verificados: 2 de 18 (11%).');
    await page.locator('[data-check-reiniciar]').click();
    await expect(conta).toHaveText('Itens verificados: 0 de 18 (0%).');
  });

  test('recibo de risco: 5 riscos, campos com rótulo e contador (RF-rp-06)', async ({ page }) => {
    await page.goto(PATH);
    const linhas = page.locator('[data-recibo] tbody tr');
    await expect(linhas).toHaveCount(5);
    const conta = page.locator('[data-rec-conta]');
    await expect(conta).toHaveText('Riscos com evidência válida: 0 de 5. Riscos não examinados: 5.');
    await page.getByLabel('Evidência e referência: Valor').fill('Piloto com três equipes');
    await page.getByLabel('Classificação: Valor').selectOption('counts');
    await page.getByLabel('Classificação: Ético').selectOption('weak');
    await expect(conta).toHaveText('Riscos com evidência válida: 1 de 5. Riscos não examinados: 3.');
  });

  test('sem JavaScript: campos nativos funcionam e os botões ficam ocultos', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(PATH);
    await expect(page.locator('.rp-check__barra')).toBeHidden();
    await expect(page.locator('.rp-recibo__barra')).toBeHidden();
    await expect(page.locator('.rp-yt__play')).toBeHidden();
    await page.getByLabel('Existe uma métrica para avaliar o resultado.').check();
    await expect(page.getByLabel('Existe uma métrica para avaliar o resultado.')).toBeChecked();
    await ctx.close();
  });

  test('sem rolagem horizontal a 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('o primeiro Tab chega ao link para pular ao conteúdo', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'o WebKit só tabula links com a opção do sistema ligada');
    await page.goto(PATH);
    await page.keyboard.press('Tab');
    await expect(page.locator('.a11y-skip')).toBeFocused();
  });

  test('sem violações sérias de acessibilidade (axe)', async ({ page }) => {
    await page.goto(PATH);
    await expectNoSeriousA11yViolations(page);
  });
});
