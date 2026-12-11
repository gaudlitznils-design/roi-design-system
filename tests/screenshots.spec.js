// 1. Screenshots: jede Seite in allen vier Kombinationen, Desktop (1440px) und Mobil (390px).
//    Abgelegt unter screenshots/. Zusätzlich: keine JS-Fehler, nichts ragt aus dem Viewport.
import { test, expect } from '@playwright/test';
import { PAGES, COMBOS, VIEWPORTS, url, ready, overflowing } from './helpers.js';

for (const [device, opts] of Object.entries(VIEWPORTS)) {
  test.describe(`Screenshots ${device}`, () => {
    test.use(opts);
    for (const p of PAGES) {
      for (const c of COMBOS) {
        test(`${p.id} ${c.style} ${c.theme} ${device}`, async ({ page }) => {
          const errors = [];
          page.on('pageerror', e => errors.push(e.message));
          page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
          await page.goto(url(p.path, c));
          await ready(page);
          await expect(page.locator('html')).toHaveAttribute('data-style', c.style);
          await expect(page.locator('html')).toHaveAttribute('data-theme', c.theme);
          await page.screenshot({ path: `screenshots/${p.id}-${c.style}-${c.theme}-${device}.png`, fullPage: true });
          expect(await overflowing(page), 'Elemente ragen aus dem Viewport').toEqual([]);
          expect(errors, 'Fehler in der Konsole').toEqual([]);
        });
      }
    }
  });
}
