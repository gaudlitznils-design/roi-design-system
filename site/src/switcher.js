// Umschalter für Stil (data-style) und Farbmodus (data-theme) am <html>.
// Die Wahl steht in der URL (?style=business&theme=dark), damit jede Kombination verlinkbar ist,
// und wird beim Seitenwechsel an interne Links angehängt.

export const STYLES = [
  { id: 'ux', label: 'UX' },
  { id: 'business', label: 'Business' }
];
export const THEMES = [
  { id: 'light', label: 'Hell' },
  { id: 'dark', label: 'Dunkel' }
];

const html = document.documentElement;
const listeners = new Set();

export function readState(search = window.location.search) {
  const q = new URLSearchParams(search);
  const style = q.get('style') === 'business' ? 'business' : 'ux';
  const t = q.get('theme');
  const theme = t === 'dark' || t === 'light' ? t : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  return { style, theme };
}

export function getState() {
  return { style: html.dataset.style || 'ux', theme: html.dataset.theme || 'light' };
}

/** Hängt Stil und Farbmodus an eine interne URL an. */
export function withState(href, state = getState()) {
  const url = new URL(href, window.location.href);
  if (url.origin !== window.location.origin) return href;
  url.searchParams.set('style', state.style);
  url.searchParams.set('theme', state.theme);
  return url.href;
}

function writeUrl(state) {
  const url = new URL(window.location.href);
  url.searchParams.set('style', state.style);
  url.searchParams.set('theme', state.theme);
  window.history.replaceState(window.history.state, '', url);
}

/** Setzt Stil und/oder Farbmodus. Teilbäume mit data-theme-follow übernehmen den Farbmodus. */
export function setState(patch, { silent = false } = {}) {
  const state = { ...getState(), ...patch };
  html.dataset.style = state.style;
  html.dataset.theme = state.theme;
  document.querySelectorAll('[data-theme-follow]').forEach(el => { el.dataset.theme = state.theme; });
  writeUrl(state);
  if (!silent) listeners.forEach(fn => fn(state));
  return state;
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function segment(label, key, options, state) {
  const group = document.createElement('div');
  group.className = 'ds-seg';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', label);
  const l = document.createElement('span');
  l.className = 'ds-seg-label';
  l.textContent = label;
  l.setAttribute('aria-hidden', 'true');
  group.append(l);
  for (const o of options) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = o.label;
    b.dataset[key === 'style' ? 'setStyle' : 'setTheme'] = o.id;
    b.setAttribute('aria-pressed', String(state[key] === o.id));
    b.addEventListener('click', () => setState({ [key]: o.id }));
    group.append(b);
  }
  return group;
}

/** Baut die beiden Schalter in container und hält sie mit dem Zustand synchron. */
export function mountSwitcher(container) {
  const state = getState();
  const wrap = document.createElement('div');
  wrap.className = 'ds-switches';
  wrap.append(segment('Stil', 'style', STYLES, state), segment('Farbmodus', 'theme', THEMES, state));
  container.append(wrap);
  const sync = s => {
    wrap.querySelectorAll('[data-set-style]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setStyle === s.style)));
    wrap.querySelectorAll('[data-set-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setTheme === s.theme)));
  };
  onChange(sync);
  return wrap;
}

let linksPatched = false;
/** Interne Links tragen beim Klick den aktuellen Stil und Farbmodus mit. */
export function keepStateOnLinks() {
  if (linksPatched) return;
  linksPatched = true;
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const raw = a.getAttribute('href');
    if (!raw || raw.startsWith('#') || /^(mailto|tel|javascript):/i.test(raw) || a.target === '_blank') return;
    const next = withState(a.href);
    if (next !== a.href) a.href = next;
  }, true);
}

/** Startzustand aus der URL übernehmen (das Inline-Skript im <head> hat ihn schon vorab gesetzt). */
export function initState() {
  const s = readState();
  return setState(s, { silent: true });
}
