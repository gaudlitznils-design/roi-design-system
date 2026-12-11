// Kopf jeder Seite: Marke, Umschalter (Stil, Farbmodus) und Navigation. Reines DOM,
// damit er auch über dem Wirkungshebel-Finder (eigenes React-Bundle) funktioniert.
import { mountSwitcher, keepStateOnLinks, initState } from './switcher.js';

export const NAV = [
  { group: 'Designsystem', items: [
    { id: 'start', href: 'index.html', label: 'Überblick' },
    { id: 'farben', href: 'farben.html', label: 'Farben' },
    { id: 'typografie', href: 'typografie.html', label: 'Typografie' },
    { id: 'form', href: 'form.html', label: 'Form & Raum' },
    { id: 'komponenten', href: 'komponenten.html', label: 'Komponenten' },
    { id: 'vergleich', href: 'vergleich.html', label: 'Stile im Vergleich' },
    { id: 'tokens', href: 'tokens.html', label: 'Tokens' }
  ] },
  { group: 'Beispiele', items: [
    { id: 'landingpage', href: 'beispiele/landingpage.html', label: 'Landingpage' },
    { id: 'kpi', href: 'beispiele/kpi.html', label: 'KPI-Übersicht' },
    { id: 'formular', href: 'beispiele/formular.html', label: 'Formular' },
    { id: 'finder', href: 'finder/index.html', label: 'Wirkungshebel-Finder' }
  ] }
];

const SVG_NS = 'http://www.w3.org/2000/svg';
export function logoMark(size = 28) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 56 20');
  svg.setAttribute('width', String(Math.round(size * 2)));
  svg.setAttribute('height', String(Math.round(size * 0.72)));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'ds-mark');
  svg.innerHTML = '<rect class="mk-red" x="10" y="8.5" width="36" height="3" rx="1.5"/><circle class="mk-yellow" cx="9" cy="10" r="7"/><circle class="mk-yellow" cx="28" cy="10" r="7"/><circle class="mk-blue" cx="47" cy="10" r="7"/>';
  return svg;
}

/**
 * @param {{ current: string, base?: string }} opts  base: relativer Pfad zur Site-Wurzel ('' oder '../')
 */
export function mountTopbar({ current, base = '' }) {
  initState();
  keepStateOnLinks();

  const skip = document.createElement('a');
  skip.className = 'ds-skip';
  skip.href = '#inhalt';
  skip.textContent = 'Zum Inhalt springen';

  const header = document.createElement('header');
  header.className = 'ds-top';
  const bar = document.createElement('div');
  bar.className = 'ds-wrap ds-top-bar';

  const brand = document.createElement('a');
  brand.className = 'ds-brand';
  brand.href = base + 'index.html';
  brand.append(logoMark(), Object.assign(document.createElement('span'), { textContent: 'ROI of UX' }));
  const sub = document.createElement('span');
  sub.className = 'ds-brand-sub';
  sub.textContent = 'Designsystem';
  brand.append(sub);
  if (current === 'start') brand.setAttribute('aria-current', 'page');

  bar.append(brand);
  mountSwitcher(bar);

  const nav = document.createElement('nav');
  nav.className = 'ds-nav';
  nav.setAttribute('aria-label', 'Hauptnavigation');
  const navInner = document.createElement('div');
  navInner.className = 'ds-wrap ds-nav-inner';
  for (const g of NAV) {
    const ul = document.createElement('ul');
    ul.setAttribute('aria-label', g.group);
    const gl = document.createElement('li');
    gl.className = 'ds-nav-group';
    gl.setAttribute('aria-hidden', 'true');
    gl.textContent = g.group;
    ul.append(gl);
    for (const it of g.items) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'ds-nav-link';
      a.href = base + it.href;
      a.textContent = it.label;
      if (it.id === current) a.setAttribute('aria-current', 'page');
      li.append(a);
      ul.append(li);
    }
    navInner.append(ul);
  }
  nav.append(navInner);
  header.append(bar, nav);

  const mount = document.getElementById('ds-top') || document.body;
  mount.replaceChildren(skip, header);
  // Mobil scrollt die Navigationszeile waagerecht: den aktiven Eintrag sichtbar machen.
  const active = nav.querySelector('[aria-current="page"]');
  if (active) {
    const list = active.closest('ul');
    if (list.scrollWidth > list.clientWidth) list.scrollLeft = active.offsetLeft - list.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
  }
  return header;
}
