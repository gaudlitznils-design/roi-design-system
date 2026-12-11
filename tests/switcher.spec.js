// 5. Umschalter: data-style und data-theme am <html> ändern sich, die berechnete Farbe eines Buttons wechselt,
//    die Wahl steht in der URL und bleibt beim Seitenwechsel erhalten.
import { test, expect } from '@playwright/test';
import { ready } from './helpers.js';

test('Umschalter ändert Attribute, Button-Farbe und URL', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/dist/site/index.html?style=ux&theme=light');
  await ready(page);
  const html = page.locator('html');
  const btn = page.locator('.rx-btn-primary').first();
  const color = () => btn.evaluate(el => getComputedStyle(el).backgroundColor);

  await expect(html).toHaveAttribute('data-style', 'ux');
  await expect(html).toHaveAttribute('data-theme', 'light');
  const uxLight = await color();
  expect(uxLight).toBe('rgb(213, 0, 7)');

  await page.getByRole('group', { name: 'Stil' }).getByRole('button', { name: 'Business' }).click();
  await expect(html).toHaveAttribute('data-style', 'business');
  const bizLight = await color();
  expect(bizLight).not.toBe(uxLight);
  expect(page.url()).toContain('style=business');

  await page.getByRole('group', { name: 'Farbmodus' }).getByRole('button', { name: 'Dunkel' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  const bizDark = await color();
  expect(bizDark).not.toBe(bizLight);
  expect(page.url()).toContain('theme=dark');
  await expect(page.getByRole('group', { name: 'Farbmodus' }).getByRole('button', { name: 'Dunkel' })).toHaveAttribute('aria-pressed', 'true');

  // Seitenwechsel über die Navigation: Wahl bleibt erhalten.
  await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Komponenten' }).click();
  await page.waitForURL(/komponenten\.html/);
  await ready(page);
  expect(page.url()).toContain('style=business');
  expect(page.url()).toContain('theme=dark');
  await expect(html).toHaveAttribute('data-style', 'business');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  expect(await page.locator('.rx-btn-primary').first().evaluate(el => getComputedStyle(el).backgroundColor)).toBe(bizDark);

  // Zurück auf ux: Farbe wechselt wieder.
  await page.getByRole('group', { name: 'Stil' }).getByRole('button', { name: 'UX' }).click();
  await expect(html).toHaveAttribute('data-style', 'ux');
  expect(await page.locator('.rx-btn-primary').first().evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 107, 110)');
});

test('Finder: eigener Hell/Dunkel-Knopf und Umschalter bleiben synchron', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/dist/site/finder/index.html?style=ux&theme=light');
  await ready(page);
  const html = page.locator('html');
  await page.getByRole('group', { name: 'Farbmodus' }).getByRole('button', { name: 'Dunkel' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('#root header.top .icon-btn')).toHaveAttribute('aria-label', /Hellen Modus/);
  await page.locator('#root header.top .icon-btn').click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('group', { name: 'Farbmodus' }).getByRole('button', { name: 'Hell' })).toHaveAttribute('aria-pressed', 'true');
  expect(page.url()).toContain('theme=light');
});
