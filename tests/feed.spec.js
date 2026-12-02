import { test, expect } from '@playwright/test';

/*
 * Smoke test para o feed RSS.
 * Spec: docs/specs/feed-rss/SDD-feed.md §8
 *
 * Protege: RF-FD-20 (200 OK), RF-FD-21 (XML bem formado),
 * RF-FD-22 (atom:link self), RF-FD-24/25 (autodiscovery),
 * RF-FD-26 (links de subscrição em /videos e /catalogo).
 */

test.describe('Feed RSS — /feed.xml', () => {
  test('responde 200 com Content-Type XML', async ({ page }) => {
    const res = await page.goto('/feed.xml');
    expect(res?.status()).toBe(200);
    const ct = res?.headers()['content-type'] ?? '';
    expect(ct).toMatch(/xml/);
  });

  test('XML tem elementos obrigatórios do RSS 2.0', async ({ page }) => {
    await page.goto('/feed.xml');
    const body = await page.content();
    expect(body).toContain('<rss version="2.0"');
    expect(body).toContain('<channel>');
    expect(body).toContain('<title>');
    expect(body).toContain('<link>');
    expect(body).toContain('<description>');
    expect(body).toContain('atom:link');
  });

  test('contém pelo menos um <item>', async ({ page }) => {
    await page.goto('/feed.xml');
    const body = await page.content();
    expect(body).toContain('<item>');
  });
});

test.describe('Feed RSS — /en/feed.xml', () => {
  test('responde 200 com Content-Type XML', async ({ page }) => {
    const res = await page.goto('/en/feed.xml');
    expect(res?.status()).toBe(200);
    const ct = res?.headers()['content-type'] ?? '';
    expect(ct).toMatch(/xml/);
  });

  test('XML tem elementos obrigatórios do RSS 2.0', async ({ page }) => {
    await page.goto('/en/feed.xml');
    const body = await page.content();
    expect(body).toContain('<rss version="2.0"');
    expect(body).toContain('<channel>');
    expect(body).toContain('atom:link');
  });
});

test.describe('Feed RSS — autodiscovery (RF-FD-24/25)', () => {
  test('home PT-BR tem link autodiscovery para /feed.xml', async ({ page }) => {
    await page.goto('/');
    const href = await page.getAttribute('link[rel="alternate"][type="application/rss+xml"]', 'href');
    expect(href).toBe('/feed.xml');
  });

  test('home EN tem link autodiscovery para /en/feed.xml', async ({ page }) => {
    await page.goto('/en/');
    const href = await page.getAttribute('link[rel="alternate"][type="application/rss+xml"]', 'href');
    expect(href).toBe('/en/feed.xml');
  });
});

test.describe('Feed RSS — links de subscrição (RF-FD-26)', () => {
  test('/videos.html tem link para /feed.xml', async ({ page }) => {
    await page.goto('/videos.html');
    const link = page.locator('a[href="/feed.xml"]').first();
    await expect(link).toBeVisible();
  });

  test('/catalogo.html tem link para /feed.xml', async ({ page }) => {
    await page.goto('/catalogo.html');
    const link = page.locator('a[href="/feed.xml"]').first();
    await expect(link).toBeVisible();
  });
});
