// Sehr kleiner Markdown-Renderer für die Komponenten-READMEs: Absätze, Listen, `Code`, **fett**.
import React from 'react';

function inline(text, key = 0) {
  const parts = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const tok = m[0];
    parts.push(tok.startsWith('`')
      ? <code className="ds-inline" key={`${key}-${i++}`}>{tok.slice(1, -1)}</code>
      : <strong key={`${key}-${i++}`}>{tok.slice(2, -2)}</strong>);
    last = m.index + tok.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Gibt { intro, rules } zurück: intro = erster Absatz, rules = alle Listenpunkte. */
export function parseReadme(md) {
  const lines = md.split('\n').filter(l => !l.startsWith('# '));
  const paras = [];
  const rules = [];
  let buf = [];
  for (const l of lines) {
    if (l.startsWith('- ')) rules.push(l.slice(2));
    else if (!l.trim()) { if (buf.length) paras.push(buf.join(' ')); buf = []; }
    else buf.push(l.trim());
  }
  if (buf.length) paras.push(buf.join(' '));
  return { paras, rules };
}

export function Md({ text }) {
  return <>{inline(text)}</>;
}
