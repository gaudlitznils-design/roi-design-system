// Gemeinsame Daten und Helfer für die Tests.
export const PAGES = [
  { id: 'start', path: 'index.html' },
  { id: 'farben', path: 'farben.html' },
  { id: 'typografie', path: 'typografie.html' },
  { id: 'form', path: 'form.html' },
  { id: 'komponenten', path: 'komponenten.html' },
  { id: 'vergleich', path: 'vergleich.html' },
  { id: 'tokens', path: 'tokens.html' },
  { id: 'landingpage', path: 'beispiele/landingpage.html' },
  { id: 'kpi', path: 'beispiele/kpi.html' },
  { id: 'formular', path: 'beispiele/formular.html' },
  { id: 'finder', path: 'finder/index.html' }
];
export const COMBOS = [
  { style: 'ux', theme: 'light' },
  { style: 'ux', theme: 'dark' },
  { style: 'business', theme: 'light' },
  { style: 'business', theme: 'dark' }
];
export const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobil: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
};
export const url = (p, { style, theme }) => `/dist/site/${p}?style=${style}&theme=${theme}`;

/** Wartet, bis Inhalt, Schriften und Bilder stehen. */
export async function ready(page) {
  await page.waitForFunction(() => {
    const app = document.getElementById('app') || document.getElementById('root');
    return app && app.children.length > 0 && document.querySelector('.ds-top');
  });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; }))));
  await page.waitForTimeout(150);
}

/** Elemente, die rechts aus dem Viewport ragen und nicht in einem scrollbaren/abschneidenden Container liegen. */
export async function overflowing(page) {
  return page.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const out = [];
    const clipped = el => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === 'auto' || ox === 'scroll' || ox === 'hidden') return true;
      }
      return false;
    };
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      if (r.right > W + 1 && !clipped(el)) out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} → ${Math.round(r.right)}px`);
    }
    return out.slice(0, 10);
  });
}
