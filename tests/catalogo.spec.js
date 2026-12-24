// Catálogo compacto e páginas de tema — docs/specs/evolucao-v2/ESPECIFICACAO.md §7 (NAV-01, NAV-02, CA-09, CA-10).
import { test, expect } from '@playwright/test';

const CELULAR = { width: 390, height: 844 };
const semRolagemLateral = (page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test('CA-10 · no celular o catálogo é curto e não rola para o lado', async ({ page }) => {
  await page.setViewportSize(CELULAR);
  await page.goto('/catalogo.html');
  const telas = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
  // A meta é 5 telas. A folga cobre títulos longos em "Recentes", que mudam sozinhos.
  expect(telas).toBeLessThanOrEqual(5.5);
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await semRolagemLateral(page), `${width}px`).toBe(true);
  }
});

test('CA-10 · trilhas e lista completa abrem pelo teclado', async ({ page }) => {
  await page.goto('/catalogo.html');
  for (const seletor of ['#trilhas details', '#lista details']) {
    const bloco = page.locator(seletor).first();
    await expect(bloco.locator('a').first()).toBeHidden();
    await bloco.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(bloco.locator('a').first()).toBeVisible();
  }
});

test('NAV-01 · a busca do catálogo abre os resultados do texto digitado', async ({ page }) => {
  await page.goto('/catalogo.html');
  await page.getByRole('searchbox', { name: 'Buscar no acervo' }).fill('Salesforce');
  await page.keyboard.press('Enter');
  const dialogo = page.getByRole('dialog');
  await expect(dialogo.getByRole('searchbox')).toHaveValue('Salesforce');
  await expect(dialogo.locator('.bs-res li').first()).toBeVisible();
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('CA-10 · a lista completa e a busca continuam acessíveis', async ({ page }) => {
    await page.goto('/catalogo.html');
    await page.locator('#lista summary').click();
    await expect(page.locator('#lista a[href="./develop-engineering.html"]')).toBeVisible();
    await expect(page.locator('form[role="search"]')).toHaveAttribute('action', '/busca');
  });
});

test('CA-09 · do catálogo para o tema: início, páginas e vídeos', async ({ page }) => {
  await page.setViewportSize(CELULAR);
  await page.goto('/catalogo.html');
  await page.locator('#tema-engenharia-agentica a').click();
  await page.waitForURL(/\/temas\/engenharia-agentica/);
  for (const nome of ['Comece por aqui', /^Páginas e artigos/, /^Vídeos com artigo/, /^Vídeos sem artigo/, 'Temas próximos']) {
    await expect(page.getByRole('heading', { level: 2, name: nome })).toBeVisible();
  }
  expect(await semRolagemLateral(page)).toBe(true);
});
