// Daten für die Doku-Seiten: aufgelöste Tokens, Kontraste und die READMEs der Komponenten.
import { useEffect, useState } from 'react';
import tokens from '../../dist/tokens.json';
import contrast from '../../dist/contrast.json';
import { getState, onChange } from './switcher.js';

export { tokens, contrast };
export const byName = Object.fromEntries(tokens.map(t => [t.name, t]));

const readmes = import.meta.glob('../../components/*/README.md', { query: '?raw', import: 'default', eager: true });
export const readme = name => readmes[`../../components/${name}/README.md`] || '';

/** Aktueller Stil und Farbmodus; rendert bei jedem Wechsel neu. */
export function useDsState() {
  const [state, set] = useState(getState());
  useEffect(() => onChange(s => set({ ...s })), []);
  return state;
}

export const value = (name, { style, theme }, raw = true) => {
  const t = byName[name];
  if (!t) return '';
  const v = t.values[style][theme];
  return raw ? v.raw : v.css;
};

export const contrastsFor = (name, { style, theme }) =>
  contrast.filter(c => c.style === style && c.theme === theme && (c.fg === name || c.bg === name));

export const STYLE_LABEL = { ux: 'UX', business: 'Business' };
export const THEME_LABEL = { light: 'Hell', dark: 'Dunkel' };
