// Keine Reste von Pop-Art im Stil business: kein Boogaloo, keine Rasterpunkte oder Strahlen,
// keine harten Schatten, keine Schieflagen, keine sichtbaren Illustrationen.
import { test, expect } from '@playwright/test';
import { PAGES, url, ready } from './helpers.js';

for (const theme of ['light', 'dark']) {
  for (const p of PAGES) {
    test(`business ohne Pop-Art: ${p.id} ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(url(p.path, { style: 'business', theme }));
      await ready(page);
      const found = await page.evaluate(() => {
        const out = [];
        const name = el => `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}`;
        const hardShadow = v => v !== 'none' && v.split(/,(?![^(]*\))/).some(s => {
          if (/inset/.test(s)) return false;
          const nums = (s.replace(/rgba?\([^)]*\)/g, '').match(/-?[\d.]+px/g) || []).map(parseFloat);
          const [x = 0, y = 0, blur = 0] = nums;
          return blur === 0 && (x !== 0 || y !== 0);
        });
        // Die Vergleichsseite zeigt ux bewusst daneben: Teilbäume mit data-style="ux" zählen nicht.
        for (const el of document.querySelectorAll("body *")) {
          if (el.closest('[data-style="ux"]')) continue;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          const visible = r.width > 0 && r.height > 0;
          if (visible && el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && /boogaloo/i.test(cs.fontFamily.split(',')[0])) out.push(`Boogaloo: ${name(el)}`);
          if (hardShadow(cs.boxShadow)) out.push(`harter Schatten: ${name(el)} ${cs.boxShadow}`);
          if (cs.rotate !== 'none' && cs.rotate !== '0deg') out.push(`Schieflage: ${name(el)} ${cs.rotate}`);
          for (const pseudo of ['::before', '::after']) {
            const ps = getComputedStyle(el, pseudo);
            if (/radial-gradient|conic-gradient/.test(ps.backgroundImage)) out.push(`Raster/Strahlen: ${name(el)}${pseudo}`);
          }
          if (visible && (el.tagName === 'IMG' || el.matches('.rx-cover-art, .lp-figure, .hero-figure'))) out.push(`Illustration sichtbar: ${name(el)}`);
        }
        return [...new Set(out)].slice(0, 15);
      });
      expect(found).toEqual([]);
    });
  }
}
