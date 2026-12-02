import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { expectNoSeriousA11yViolations } from './_helpers/axe.js';

/*
 * Suíte da página "O que a frustração diante da IA revela sobre nós?".
 * Spec: docs/specs/pages/frustracao-diante-da-ia/SPEC.md
 *
 * O que ela protege, além do smoke:
 * - RF-fr-01: o texto do artigo é o da fonte (content/artigos/), sem cortes.
 * - RF-fr-02: toda citação no texto leva a uma referência que existe, e toda
 *   referência é citada pelo menos uma vez.
 * - RF-fr-03: o vídeo só carrega o YouTube depois do clique.
 */

const PATH = '/frustracao-diante-da-ia.html';
const FONTE = readFileSync(new URL('../content/artigos/frustracao-diante-da-ia.md', import.meta.url), 'utf8');

test.describe('Frustração diante da IA — página', () => {
  test('carrega, um único H1, canonical e descrição', async ({ page }) => {
    const res = await page.goto(PATH);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/frustração diante da IA/);
    await expect(page.locator('h1')).toHaveCount(1);
    const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
    expect(canonical).toContain('frustracao-diante-da-ia');
    const desc = await page.getAttribute('meta[name="description"]', 'content');
    expect(desc?.length).toBeGreaterThan(50);
    expect(desc?.length).toBeLessThanOrEqual(160);
  });

  test('o artigo completo está na página: 9 seções, Resumo, Abstract e Referências', async ({ page }) => {
    await page.goto(PATH);
    const artigo = page.locator('#artigo');
    await expect(artigo.locator('h2[id^="art-"]')).toHaveCount(12);
    await expect(artigo.locator('[lang="en"] #art-abstract')).toHaveCount(1);
    await expect(artigo).toContainText('fluência sem competência');
  });

  test('o texto do artigo é o da fonte, palavra por palavra', async ({ page }) => {
    await page.goto(PATH);
    const texto = await page.evaluate(() => {
      const a = document.querySelector('#artigo').cloneNode(true);
      a.querySelectorAll('.fr-sumario, .fr-artigo__cab, .fr-citar').forEach((n) => n.remove());
      const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
      const partes = [];
      while (w.nextNode()) partes.push(w.currentNode.nodeValue);
      return partes.join(' ');
    });
    const fonte = FONTE.slice(FONTE.indexOf('## Resumo'))
      .replace(/\\times/g, '×').replace(/^\s*\d+\.\s/gm, ' ');
    const palavras = (s) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
    expect(palavras(texto)).toEqual(palavras(fonte));
  });

  test('citações e referências batem nos dois sentidos (27 referências)', async ({ page }) => {
    await page.goto(PATH);
    const refs = await page.locator('#artigo .fr-refs > li[id^="ref-"]').evaluateAll((li) => li.map((l) => l.id));
    expect(refs).toHaveLength(27);
    const alvos = await page.locator('#artigo a.fr-cit').evaluateAll((a) => a.map((x) => x.getAttribute('href').slice(1)));
    for (const alvo of alvos) expect(refs, `citação sem referência: ${alvo}`).toContain(alvo);
    for (const ref of refs) expect(alvos, `referência nunca citada: ${ref}`).toContain(ref);
  });

  test('áudio com controles e link de download', async ({ page }) => {
    await page.goto(PATH);
    const audio = page.locator('#ouvir audio');
    await expect(audio).toHaveAttribute('controls', '');
    await expect(page.locator('#ouvir a[download]')).toHaveAttribute('href', /\.m4a$/);
  });

  test('vídeo em fachada: o YouTube só carrega depois do clique', async ({ page }) => {
    await page.goto(PATH);
    const caixa = page.locator('#assistir .fr-yt');
    await expect(caixa.locator('iframe')).toHaveCount(0);
    await caixa.locator('.fr-yt__play').click();
    await expect(caixa.locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/pxW2t3E1Wx4/);
  });

  test('atalho de volta ao sumário aparece só durante a leitura e mostra a seção atual (RF-fr-07)', async ({ page }) => {
    // Com o aviso de cookies aberto, o atalho fica oculto; aqui a escolha já foi feita.
    await page.addInitScript(() => localStorage.setItem('consent_v', JSON.stringify({ v: '2.0', ts: 'x', categories: { necessary: true }, method: 'explicit' })));
    await page.goto(PATH);
    const atalho = page.locator('[data-ir-sumario]');
    await expect(atalho).toBeHidden();
    await page.locator('#art-5-o-paradoxo-da-fluencia-e-o-lugar-complementar-da-friccao-produtiva').scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 400);
    await expect(atalho).toBeVisible();
    await expect(atalho).toContainText(/Sumário · 5\./);
    await atalho.click();
    await expect(page.locator('#fr-sumario-t')).toBeInViewport();
  });

  test('sem violações sérias de acessibilidade (axe)', async ({ page }) => {
    await page.goto(PATH);
    await expectNoSeriousA11yViolations(page);
  });
});
