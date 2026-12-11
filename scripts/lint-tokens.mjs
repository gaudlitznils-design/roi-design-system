#!/usr/bin/env node
// Token-Lint: schlägt fehl, wenn in Komponenten- oder Seiten-CSS feste Farbwerte (#…, rgb(…), hsl(…))
// oder feste px-Werte für Schatten, Rahmen, Radien oder Schriftgrößen stehen.
// Erlaubt sind sie nur in tokens/ (und im daraus erzeugten dist/).
//
//   npm run lint:tokens               prüft components/ und site/
//   node scripts/lint-tokens.mjs a.css  prüft nur die genannten Dateien
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCAN = ['components', 'site'];
const SKIP_DIRS = new Set(['node_modules', 'dist', 'tokens', 'fonts']);
// Eigenschaften, in denen keine px-Werte stehen dürfen.
const PX_PROPS = /^(box-shadow|text-shadow|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-width)?|border-(top|bottom)-(left|right)-radius|border-(start|end)-(start|end)-radius|border-radius|outline(-width)?|font-size|font)$/;
const COLOR = /#[0-9a-fA-F]{3,8}\b|\b(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\(/;
const PX = /(^|[^\w.-])-?\d*\.?\d+px\b/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(css|html)$/.test(e.name)) out.push(p);
  }
  return out;
}

/** Liefert [{ start, css }]: CSS einer Datei bzw. die <style>-Blöcke einer HTML-Datei. */
function cssChunks(file, text) {
  if (file.endsWith('.css')) return [{ start: 0, css: text }];
  const out = [];
  const re = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = re.exec(text))) out.push({ start: m.index + m[0].indexOf('>') + 1, css: m[1] });
  return out;
}

export function lintCss(css) {
  const findings = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ' '));
  // Segmente zwischen { und } bzw. { und {: endet ein Segment mit }, ist es eine Deklarationsliste.
  let segStart = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch !== '{' && ch !== '}') continue;
    if (ch === '}') {
      const block = clean.slice(segStart, i);
      const re = /([a-zA-Z-]+)\s*:\s*([^;]+)/g;
      let m;
      while ((m = re.exec(block))) {
        const prop = m[1].toLowerCase();
        if (prop.startsWith('--')) continue;
        const value = m[2].replace(/url\([^)]*\)/g, '').replace(/!important/, '').trim();
        const offset = segStart + m.index;
        if (COLOR.test(value)) findings.push({ offset, prop, value, why: 'feste Farbe' });
        else if (PX_PROPS.test(prop) && PX.test(value)) findings.push({ offset, prop, value, why: 'fester px-Wert' });
      }
    }
    segStart = i + 1;
  }
  return findings;
}

export function lintFiles(files) {
  const out = [];
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const { start, css } of cssChunks(file, text)) {
      for (const f of lintCss(css)) {
        const line = text.slice(0, start + f.offset).split('\n').length;
        out.push({ file: path.relative(root, file), line, ...f });
      }
    }
  }
  return out;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const files = args.length ? args.map(a => path.resolve(a)) : SCAN.flatMap(d => walk(path.join(root, d)));
  const findings = lintFiles(files);
  if (findings.length) {
    console.error(`Token-Lint: ${findings.length} Fund(e). Feste Werte gehören nach tokens/.`);
    for (const f of findings) console.error(`  ${f.file}:${f.line}  ${f.prop}: ${f.value}  (${f.why})`);
    process.exit(1);
  }
  console.log(`Token-Lint: ${files.length} Dateien geprüft, keine festen Farben, Schatten, Rahmen, Radien oder Schriftgrößen.`);
}
