// Rendert eine unveränderte components/<Name>/preview.html mit den neuen Komponenten und Tokens.
// Wird vom Regressionstest (Stil ux gegen Original) und für die Einbettung in der Doku genutzt.
import React from 'react';
import * as ReactDOM from 'react-dom/client';
import '../../dist/tokens.css';
import '../../components/fonts.css';
import '../../components/roi-of-ux.css';
import RoiOfUx from '../../components/roi-of-ux.js';

const previews = import.meta.glob('../../components/*/preview.html', { query: '?raw', import: 'default', eager: true });
window.React = React;
window.ReactDOM = ReactDOM;
window.RoiOfUx = RoiOfUx;

const name = new URLSearchParams(window.location.search).get('c') || 'Button';
const raw = previews[`../../components/${name}/preview.html`];
if (!raw) {
  document.body.textContent = `Keine Vorschau für „${name}“.`;
} else {
  const doc = new DOMParser().parseFromString(raw, 'text/html');
  doc.head.querySelectorAll('style').forEach(s => document.head.append(s.cloneNode(true)));
  const scripts = [...doc.body.querySelectorAll('script')];
  scripts.forEach(s => s.remove());
  document.body.insertAdjacentHTML('afterbegin', doc.body.innerHTML);
  scripts.forEach(s => new Function(s.textContent)());
}
document.body.dataset.ready = 'true';
