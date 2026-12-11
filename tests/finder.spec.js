// 6. Finder: kompletter Durchlauf im Wirkungshebel-Finder in beiden Stilen, das Ergebnis erscheint.
import { test, expect } from '@playwright/test';
import { ready } from './helpers.js';

for (const style of ['ux', 'business']) {
  for (const theme of ['light', 'dark']) {
    test(`Durchlauf über die Maßnahme (Desktop) ${style} ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`/dist/site/finder/index.html?style=${style}&theme=${theme}`);
      await ready(page);
      const satz = page.locator('.satz');
      await expect(satz.locator('.slot.is-open')).toHaveCount(3);

      await page.getByRole('button', { name: 'Mehr Weißraum' }).click();
      await page.locator('.col').nth(1).locator('button.card').filter({ hasText: 'Bessere Übersicht' }).click();
      await page.locator('.col').nth(2).locator('button.card').filter({ hasText: 'Customer Effort Score' }).click();

      await expect(satz).toHaveClass(/is-complete/);
      await expect(satz.locator('.slot.is-open')).toHaveCount(0);
      await expect(satz).toContainText('Wir nutzen mehr Weißraum, um eine bessere Übersicht zu erreichen');
      await expect(satz).toContainText('Customer Effort Score');
      await expect(satz.getByRole('button', { name: 'Als Satz kopieren' })).toBeVisible();
      await page.screenshot({ path: `screenshots/finder-ergebnis-${style}-${theme}-desktop.png`, fullPage: true });
    });
  }

  test.describe(`Mobil ${style}`, () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test(`Durchlauf nach KPI (Mobil) ${style}`, async ({ page }) => {
    await page.goto(`/dist/site/finder/index.html?style=${style}&theme=light`);
    await ready(page);
    await page.getByRole('button', { name: 'Nach KPI starten' }).click();
    // Schritt 1: KPI wählen. Danach springt der Finder selbst zum nächsten Schritt.
    await page.locator('.col button[aria-pressed]').filter({ hasText: 'Conversion Rate' }).first().click();
    const satz = page.locator('.satz');
    // Schritt 2 und 3: jeweils die erste Option wählen, sobald der Schritt aktiv ist.
    for (const step of ['Wirkung', 'Maßnahme']) {
      const next = page.locator('.mnav .btn-pri');
      if (!(await page.locator('.col h2').first().textContent()).includes(step) && (await next.isEnabled())) await next.click();
      await expect(page.locator('.col h2').first()).toContainText(step);
      await page.locator('.col button[aria-pressed="false"]').first().click();
    }
    const toResult = page.getByRole('button', { name: 'Zum Ergebnis' });
    if (await toResult.isVisible() && await toResult.isEnabled()) await toResult.click();
    await expect(satz).toHaveClass(/is-complete/);
    await expect(satz).toContainText('Conversion Rate');
    await page.screenshot({ path: `screenshots/finder-ergebnis-${style}-light-mobil.png`, fullPage: true });
  });
  });
}
