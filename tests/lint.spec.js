// 4. Token-Lint: npm run lint:tokens läuft vor den Tests. Hier wird geprüft, dass der Lint feste Werte wirklich findet.
import { test, expect } from '@playwright/test';
import { lintCss, lintFiles } from '../scripts/lint-tokens.mjs';

test('Lint findet feste Farben und px-Werte', () => {
  const bad = `.a { color: #d50007; background: rgb(0 0 0 / .2); box-shadow: 3px 3px 0 var(--pop-c); }
.b { border: 2px solid var(--line); border-radius: 12px; font-size: 15px; outline: 3px solid red; }`;
  const f = lintCss(bad).map(x => x.prop);
  expect(f).toEqual(['color', 'background', 'box-shadow', 'border', 'border-radius', 'font-size', 'outline']);
});

test('Lint lässt Tokens, Abstände und Selektoren in Ruhe', () => {
  const ok = `#inhalt a:hover { color: var(--link); padding: 0 18px; border: var(--border-width-control) solid var(--ctl-c); }
@media (width <= 759.98px) { .x { font-size: var(--fs-body); box-shadow: var(--shadow-card) var(--pop-c); --raw: #fff; } }`;
  expect(lintCss(ok)).toEqual([]);
});

test('Original-bundle.css hätte Funde, die neue Komponenten-CSS nicht', () => {
  expect(lintFiles(['source/design-system/components/bundle.css']).length).toBeGreaterThan(20);
  expect(lintFiles(['components/roi-of-ux.css', 'site/finder/finder.css', 'site/src/site.css', 'site/src/topbar.css'])).toEqual([]);
});
