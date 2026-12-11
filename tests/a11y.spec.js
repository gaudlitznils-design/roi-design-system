// 2. Barrierefreiheit: axe-core auf jeder Seite in allen vier Kombinationen (Desktop und Mobil).
//    Keine Verstöße der Stufen „serious“ oder „critical“, insbesondere keine Kontrastfehler.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES, COMBOS, VIEWPORTS, url, ready } from './helpers.js';

const summary = v => v.map(x => `${x.impact} ${x.id}: ${x.help} → ${x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);

for (const [device, opts] of Object.entries(VIEWPORTS)) {
  test.describe(`axe ${device}`, () => {
    test.use(opts);
    for (const p of PAGES) {
      for (const c of COMBOS) {
        test(`${p.id} ${c.style} ${c.theme} ${device}`, async ({ page }) => {
          await page.goto(url(p.path, c));
          await ready(page);
          const res = await new AxeBuilder({ page }).analyze();
          const bad = res.violations.filter(v => v.impact === 'serious' || v.impact === 'critical');
          expect(summary(bad)).toEqual([]);
        });
      }
    }
  });
}

// Auch geöffnete Zustände prüfen: Tooltip offen, Finder vollständig ausgefüllt.
for (const c of COMBOS) {
  test(`Zustände: Tooltip und Finder-Ergebnis ${c.style} ${c.theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(url('finder/index.html', c));
    await ready(page);
    await page.getByRole('button', { name: 'Mehr Weißraum' }).click();
    await page.locator('.col').nth(1).locator('button.card').first().click();
    await page.locator('.col').nth(2).locator('button.card').first().click();
    await page.locator('.col').nth(2).locator('.info-btn').first().click();
    const res = await new AxeBuilder({ page }).analyze();
    expect(summary(res.violations.filter(v => v.impact === 'serious' || v.impact === 'critical'))).toEqual([]);
  });
}
