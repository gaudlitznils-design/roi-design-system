// Einstieg des Wirkungshebel-Finders: Tokens und Finder-Stile laden, Kopf mit Umschalter setzen,
// dann das unveränderte Finder-Bundle starten. Der Finder hat einen eigenen Hell/Dunkel-Knopf;
// beide Schalter werden hier synchron gehalten.
import '../../dist/tokens.css';
import '../../components/fonts.css';
import '../src/topbar.css';
import './finder.css';
import { mountTopbar } from '../src/topbar.js';
import { onChange, setState, getState } from '../src/switcher.js';

mountTopbar({ current: 'finder', base: '../' });

const html = document.documentElement;
const finderToggle = () => document.querySelector('#root header.top .icon-btn');
// Der Knopf des Finders beschriftet die Aktion: „Dunklen Modus einschalten“ heißt, der Finder ist hell.
const finderTheme = btn => (/dunkl|dark/i.test(btn.getAttribute('aria-label') || '') ? 'light' : 'dark');

let known = getState().theme;
onChange(state => {
  known = state.theme;
  const btn = finderToggle();
  if (btn && finderTheme(btn) !== state.theme) btn.click();
});
// Der Finder hat den Farbmodus selbst gewechselt: URL und Umschalter nachziehen.
new MutationObserver(() => {
  const t = html.dataset.theme;
  if (t && t !== known) setState({ theme: t });
}).observe(html, { attributes: true, attributeFilter: ['data-theme'] });

import('./app.js');
