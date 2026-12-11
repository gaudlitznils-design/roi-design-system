// 3. Regression Stil ux: Die Komponenten-Vorschauen aus source/ (Original-bundle.css, Original-tokens.css)
//    und dieselben Vorschauen mit den neuen Tokens und Komponenten im Stil ux werden per Screenshot verglichen.
//    Toleranz: höchstens 1 % abweichende Pixel. Zusätzlich der Wirkungshebel-Finder gegen das Original.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const COMPONENTS = fs.readdirSync('source/design-system/components').filter(d => fs.existsSync(`source/design-system/components/${d}/preview.html`));
const MAX = 0.01;

function diff(a, b, name) {
  const A = PNG.sync.read(a), B = PNG.sync.read(b);
  expect(`${B.width}x${B.height}`, `${name}: Größe`).toBe(`${A.width}x${A.height}`);
  const out = new PNG({ width: A.width, height: A.height });
  const n = pixelmatch(A.data, B.data, out.data, A.width, A.height, { threshold: 0.1 });
  const ratio = n / (A.width * A.height);
  fs.mkdirSync('screenshots/regression', { recursive: true });
  fs.writeFileSync(`screenshots/regression/${name}-original.png`, a);
  fs.writeFileSync(`screenshots/regression/${name}-neu.png`, b);
  if (n) fs.writeFileSync(`screenshots/regression/${name}-diff.png`, PNG.sync.write(out));
  return ratio;
}

test.describe('Regression ux: Komponenten', () => {
  test.use({ viewport: { width: 960, height: 400 } });
  for (const theme of ['light', 'dark']) {
    for (const c of COMPONENTS) {
      test(`${c} ${theme}`, async ({ page }) => {
        const shot = async u => {
          await page.goto(u);
          await page.waitForSelector('body[data-ready]');
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(150);
          return page.screenshot();
        };
        const a = await shot(`/tests/fixtures/original-preview.html?c=${c}&theme=${theme}`);
        const b = await shot(`/dist/site/preview.html?c=${c}&style=ux&theme=${theme}`);
        const ratio = diff(a, b, `${c}-${theme}`);
        console.log(`  ${c} ${theme}: ${(ratio * 100).toFixed(3)} % Abweichung`);
        expect(ratio).toBeLessThanOrEqual(MAX);
      });
    }
  }
});

test.describe('Regression ux: Wirkungshebel-Finder', () => {
  for (const [w, theme] of [[1440, 'light'], [1440, 'dark'], [390, 'light'], [390, 'dark']]) {
    test(`Finder ${w}px ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      const shot = async u => {
        await page.goto(u);
        await page.waitForSelector('#root .site');
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);
        return page.locator('#root .site').screenshot();
      };
      const a = await shot(`/source/wirkungshebel-finder/index.html?theme=${theme}`);
      const b = await shot(`/dist/site/finder/index.html?style=ux&theme=${theme}`);
      const ratio = diff(a, b, `finder-${w}-${theme}`);
      console.log(`  Finder ${w}px ${theme}: ${(ratio * 100).toFixed(3)} % Abweichung`);
      expect(ratio).toBeLessThanOrEqual(MAX);
    });
  }
});
