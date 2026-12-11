#!/usr/bin/env node
// Baut aus tokens/primitives.json und tokens/semantic.json (DTCG) die Ausgaben in dist/:
//   tokens.css            CSS-Variablen je Stil × Farbmodus
//   tokens.json           aufgelöste Werte für die Doku-Seiten
//   figma-variables.json  Sammlungen „Primitive“, „Stil“ und „Farbmodus“ für Figma
//   contrast.json         Kontrastwerte; der Build bricht ab, wenn ein Paar unter dem Minimum liegt
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const X = 'com.roi-of-ux';
const STYLES = ['ux', 'business'];
const THEMES = ['light', 'dark'];
const PRIMITIVE_GROUPS = ['palette', 'font', 'dimension'];

const prim = JSON.parse(fs.readFileSync(path.join(root, 'tokens/primitives.json'), 'utf8'));
const sem = JSON.parse(fs.readFileSync(path.join(root, 'tokens/semantic.json'), 'utf8'));

/* ---------- Primitive ---------- */
function getPath(obj, p) {
  return p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function formatValue(v) {
  if (Array.isArray(v)) return v.map(f => (/\s/.test(f) ? `"${f}"` : f)).join(', ');
  return String(v);
}
function primitive(ref) {
  const t = getPath(prim, ref);
  if (!t || !('$value' in t)) throw new Error(`Unbekannte Primitive: {${ref}}`);
  return resolveRefs(formatValue(t.$value), { raw: true });
}

/* ---------- Semantik ---------- */
const tokens = []; // { name, group, type, description, modes, mobile }
for (const [group, entries] of Object.entries(sem)) {
  if (group.startsWith('$')) continue;
  for (const [name, t] of Object.entries(entries)) {
    if (name.startsWith('$')) continue;
    const ext = t.$extensions?.[X] ?? {};
    tokens.push({ name, group, type: t.$type, description: t.$description ?? '', value: t.$value, modes: ext.modes, mobile: ext.mobile, role: ext.role });
  }
}
const byName = new Map(tokens.map(t => [t.name, t]));
const semanticRefName = ref => {
  const [group, name] = ref.split('.');
  if (!sem[group] || !sem[group][name]) throw new Error(`Unbekannter Token: {${ref}}`);
  return name;
};

// raw=false: Verweise auf semantische Tokens bleiben als var(--name) erhalten (Alias).
// raw=true:  alles wird bis zum Rohwert aufgelöst (für Kontrast und Doku).
function resolveRefs(str, { raw = false, style = 'ux', theme = 'light' } = {}) {
  return String(str).replace(/\{([^}]+)\}/g, (_, ref) => {
    const head = ref.split('.')[0];
    if (PRIMITIVE_GROUPS.includes(head)) return primitive(ref);
    const name = semanticRefName(ref);
    return raw ? valueFor(byName.get(name), style, theme, true) : `var(--${name})`;
  });
}
function rawModeValue(t, style, theme) {
  if (!t.modes) return t.value;
  const m = t.modes[style];
  return typeof m === 'object' && m !== null ? m[theme] : m;
}
function valueFor(t, style, theme, raw = false) {
  return resolveRefs(formatValue(rawModeValue(t, style, theme)), { raw, style, theme });
}
const kind = t => (!t.modes ? 'static' : typeof t.modes.ux === 'object' ? 'color' : 'style');

/* ---------- CSS ---------- */
const decl = (list, style, theme) => list.map(t => `  --${t.name}: ${valueFor(t, style, theme)};`).join('\n');
const statics = tokens.filter(t => kind(t) === 'static');
const styleOnly = tokens.filter(t => kind(t) === 'style');
const colors = tokens.filter(t => kind(t) === 'color');
const mobile = tokens.filter(t => t.mobile);

const SEL = {
  ux: ':root,\n[data-style="ux"]',
  business: '[data-style="business"]',
  'ux-light': ':root,\n[data-style="ux"][data-theme="light"],\n[data-style="ux"]:not([data-theme])',
  'ux-dark': '[data-style="ux"][data-theme="dark"],\n:root[data-theme="dark"]:not([data-style])',
  'business-light': '[data-style="business"][data-theme="light"],\n[data-style="business"]:not([data-theme])',
  'business-dark': '[data-style="business"][data-theme="dark"]'
};

let css = `/* ROI of UX – Design Tokens. ERZEUGT von scripts/build-tokens.mjs aus tokens/*.json. Nicht von Hand ändern. */
/* Zwei Achsen: data-style="ux|business" (Stil) und data-theme="light|dark" (Farbmodus).
   Ein Teilbaum mit eigenem Stil trägt immer beide Attribute. */

:root {
${decl(statics, 'ux', 'light')}
}

/* Stil (unabhängig vom Farbmodus) */
${SEL.ux} {
${decl(styleOnly, 'ux', 'light')}
}
${SEL.business} {
${decl(styleOnly, 'business', 'light')}
}
`;
for (const style of STYLES) {
  for (const theme of THEMES) {
    css += `\n/* Farbe: ${style} × ${theme} */\n${SEL[`${style}-${theme}`]} {\n${decl(colors, style, theme)}\n  color-scheme: ${theme};\n}\n`;
  }
}
const mobileDecl = style => mobile.map(t => `    --${t.name}: ${resolveRefs(t.mobile[style])};`).join('\n');
css += `\n/* Mobil (unter breakpoint-mobile) */\n@media (width <= 759.98px) {\n  ${SEL.ux.replace('\n', ' ')} {\n${mobileDecl('ux')}\n  }\n  ${SEL.business} {\n${mobileDecl('business')}\n  }\n}\n`;

/* ---------- Aufgelöste Werte für die Doku ---------- */
const resolved = tokens.map(t => {
  const values = {};
  for (const s of STYLES) {
    values[s] = {};
    for (const th of THEMES) values[s][th] = { css: valueFor(t, s, th), raw: valueFor(t, s, th, true) };
  }
  const mob = t.mobile ? Object.fromEntries(STYLES.map(s => [s, resolveRefs(t.mobile[s], { raw: true })])) : null;
  return { name: t.name, group: t.group, type: t.type, role: t.role ?? null, kind: kind(t), description: t.description, values, mobile: mob };
});

/* ---------- Kontrast ---------- */
function rgb(c) {
  const h = c.trim().replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
}
function lum(c) {
  return rgb(c).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
}
export function contrast(a, b) {
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const softs = ['surface', 'surface-raised', 'surface-sunk', 'red-soft', 'yellow-soft', 'blue-soft', 'ok-soft', 'caution-soft'];
const PAIRS = [
  ...softs.map(bg => ['ink', bg, 4.5, 'Text']),
  ...['surface', 'surface-raised', 'surface-sunk', 'yellow-soft', 'blue-soft'].map(bg => ['ink-muted', bg, 4.5, 'Text']),
  ...['surface', 'surface-raised', 'surface-sunk'].map(bg => ['link', bg, 4.5, 'Text']),
  ['red-hover', 'surface', 4.5, 'Text'],
  ['on-red', 'red', 4.5, 'Text'], ['on-red', 'red-hover', 4.5, 'Text'],
  ['on-yellow', 'yellow', 4.5, 'Text'], ['on-blue', 'blue', 4.5, 'Text'],
  ['blue', 'surface', 4.5, 'Text'], ['ok', 'ok-soft', 4.5, 'Text'], ['caution', 'caution-soft', 4.5, 'Text'],
  ['yellow-ink', 'yellow-soft', 4.5, 'Text'], ['on-ink', 'ink', 4.5, 'Text'],
  ['band-yellow-ink', 'band-yellow-bg', 4.5, 'Text'], ['band-blue-ink', 'band-blue-bg', 4.5, 'Text'],
  ...['surface', 'surface-sunk', 'yellow-soft', 'blue-soft'].map(bg => ['line-strong', bg, 3, 'Rahmen']),
  ['control-border', 'surface', 3, 'Rahmen'], ['control-border', 'surface-raised', 3, 'Rahmen'],
  ['band-yellow-line', 'band-yellow-bg', 3, 'Rahmen'], ['band-blue-line', 'band-blue-bg', 3, 'Rahmen'],
  ['focus-ring', 'surface', 3, 'Fokus'], ['band-yellow-focus', 'band-yellow-bg', 3, 'Fokus'], ['band-blue-focus', 'band-blue-bg', 3, 'Fokus'],
  ['red', 'surface', 3, 'Bedienelement']
];
const contrastReport = [];
const failures = [];
for (const s of STYLES) for (const th of THEMES) for (const [fg, bg, min, what] of PAIRS) {
  const a = valueFor(byName.get(fg), s, th, true), b = valueFor(byName.get(bg), s, th, true);
  const ratio = Math.round(contrast(a, b) * 100) / 100;
  contrastReport.push({ style: s, theme: th, fg, bg, ratio, min, what });
  if (ratio < min) failures.push(`${s}/${th}: ${fg} auf ${bg} = ${ratio}:1 (mindestens ${min}:1)`);
}

/* ---------- Figma ---------- */
const figmaType = t => (t.type === 'color' ? 'COLOR' : ['dimension', 'number', 'fontWeight'].includes(t.type) && /^-?[\d.]+(px)?$/.test(String(valueFor(t, 'ux', 'light', true))) ? 'FLOAT' : 'STRING');
const figmaVal = (t, v) => (figmaType(t) === 'FLOAT' ? parseFloat(v) : v);
const figma = {
  $description: 'Figma-Variablen, 1:1 aus tokens/ abgeleitet. Sammlung „Stil“ (Modi ux, business) trägt alles, was vom Stil abhängt, und für Farben je eine Variable pro Farbmodus. Sammlung „Farbmodus“ (Modi light, dark) verweist auf diese Stil-Variablen. So ergibt jede Kombination aus Stil-Modus und Farbmodus-Modus den richtigen Wert.',
  collections: [
    { name: 'Primitive', modes: ['Wert'], variables: [] },
    { name: 'Stil', modes: STYLES, variables: [] },
    { name: 'Farbmodus', modes: THEMES, variables: [] }
  ]
};
(function walk(obj, pfx) {
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) {
      if (v.$type === 'color') figma.collections[0].variables.push({ name: `${pfx}${k}`.replace(/\./g, '/'), type: 'COLOR', values: { Wert: v.$value } });
    } else if (v && typeof v === 'object') walk(v, `${pfx}${k}/`);
  }
})(prim.palette, 'palette/');
for (const t of tokens) {
  const k = kind(t);
  const toFigma = (style, theme) => {
    const v = rawModeValue(t, style, theme);
    const m = typeof v === 'string' && v.match(/^\{([^}]+)\}$/);
    if (m && m[1].startsWith('palette.')) return { alias: `Primitive:${m[1].replace(/\./g, '/')}` };
    if (m && !PRIMITIVE_GROUPS.includes(m[1].split('.')[0])) return { alias: `Farbmodus:color/${semanticRefName(m[1])}` };
    return figmaVal(t, valueFor(t, style, theme, true));
  };
  if (k === 'color') {
    for (const th of THEMES) figma.collections[1].variables.push({ name: `color/${t.name}/${th}`, type: 'COLOR', values: Object.fromEntries(STYLES.map(s => [s, toFigma(s, th)])) });
    figma.collections[2].variables.push({ name: `color/${t.name}`, type: 'COLOR', description: t.description, values: Object.fromEntries(THEMES.map(th => [th, { alias: `Stil:color/${t.name}/${th}` }])) });
  } else {
    figma.collections[1].variables.push({ name: `${t.group}/${t.name}`, type: figmaType(t), description: t.description, values: Object.fromEntries(STYLES.map(s => [s, toFigma(s, 'light')])) });
  }
}

/* ---------- Schreiben ---------- */
const dist = path.join(root, 'dist');
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'tokens.css'), css);
fs.writeFileSync(path.join(dist, 'tokens.json'), JSON.stringify(resolved, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'figma-variables.json'), JSON.stringify(figma, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'contrast.json'), JSON.stringify(contrastReport, null, 2) + '\n');

if (failures.length) {
  console.error(`Kontrast zu gering (${failures.length}):\n  ` + failures.join('\n  '));
  process.exit(1);
}
console.log(`Tokens gebaut: ${tokens.length} Tokens, ${contrastReport.length} Kontrastpaare geprüft → dist/tokens.css`);
