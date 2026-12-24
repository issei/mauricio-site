import { test, expect } from '@playwright/test';
import { expectNoSeriousA11yViolations } from './_helpers/axe.js';

/*
 * Página /{{slug}}. Spec: docs/specs/pages/{{slug}}/SPEC.md
 * Este é o mínimo de toda página. Acrescente um teste para cada requisito da spec.
 */

const PATH = '/{{slug}}.html';

test.describe('{{slug}}', () => {
  test('carrega, com um único h1, canonical e descrição', async ({ page }) => {
    const res = await page.goto(PATH);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://mauricio.issei.com.br/{{slug}}');
    const desc = await page.getAttribute('meta[name="description"]', 'content');
    expect(desc?.length).toBeGreaterThanOrEqual(50);
    expect(desc?.length).toBeLessThanOrEqual(160);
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
