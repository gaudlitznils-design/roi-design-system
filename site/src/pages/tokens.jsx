import React, { useState } from 'react';
import { renderPage, Hero, Main, Section, Code } from '../page.jsx';
import { Button, Badge } from '../../../components/roi-of-ux.js';
import { tokens, useDsState, STYLE_LABEL, THEME_LABEL } from '../data.js';

const COMBOS = [['ux', 'light'], ['ux', 'dark'], ['business', 'light'], ['business', 'dark']];
const GROUP_LABEL = { color: 'Farbe', typography: 'Schrift', space: 'Abstand', radius: 'Radius', size: 'Größe und Rahmen', shadow: 'Schatten', effect: 'Effekt' };

function cssFor(style, theme) {
  const lines = tokens.map(t => `  --${t.name}: ${t.values[style][theme].css};`);
  return `[data-style="${style}"][data-theme="${theme}"] {\n${lines.join('\n')}\n}`;
}

function CopyBlock() {
  const s = useDsState();
  const [combo, setCombo] = useState(null);
  const [copied, setCopied] = useState(false);
  const [style, theme] = combo || [s.style, s.theme];
  const css = cssFor(style, theme);
  const copy = async () => {
    try { await navigator.clipboard.writeText(css); } catch { /* Zwischenablage nicht verfügbar */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="ds-stack">
      <div className="ds-row" role="group" aria-label="Kombination">
        {COMBOS.map(([st, th]) => (
          <button key={st + th} type="button" className="rx-chip" aria-pressed={st === style && th === theme} onClick={() => setCombo([st, th])}>
            {STYLE_LABEL[st]} · {THEME_LABEL[th]}
          </button>
        ))}
        <Button onClick={copy}>{copied ? 'Kopiert' : 'CSS kopieren'}</Button>
      </div>
      <div style={{ maxHeight: 360, overflow: 'auto' }}>
        <Code label={`CSS-Variablen ${style} ${theme}`}>{css}</Code>
      </div>
    </div>
  );
}

function Page() {
  const groups = [...new Set(tokens.map(t => t.group))];
  return (
    <>
      <Hero tone="yellow" eyebrow="Referenz" title="Tokens" lead="Alle CSS-Variablen mit ihren Werten je Stil und Farbmodus. Quelle sind tokens/primitives.json und tokens/semantic.json im DTCG-Format; npm run tokens baut daraus dist/tokens.css." />
      <Main>
        <Section id="kopieren" title="Zum Kopieren" intro="Ein vollständiger Block für eine Kombination. Verweise auf andere Tokens bleiben als var(--…) stehen.">
          <CopyBlock />
        </Section>
        {groups.map(g => (
          <Section key={g} id={`gruppe-${g}`} title={GROUP_LABEL[g] || g}>
            <div className="ds-table-wrap" tabIndex={0} role="region" aria-label={`Tabelle ${GROUP_LABEL[g] || g}`}>
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Variable</th>
                    {COMBOS.map(([s, t]) => <th key={s + t}>{STYLE_LABEL[s]} · {THEME_LABEL[t]}</th>)}
                    <th>Verwendung</th>
                  </tr>
                </thead>
                <tbody>
                  {tokens.filter(t => t.group === g).map(t => (
                    <tr key={t.name}>
                      <td><code className="ds-inline">--{t.name}</code> {t.description.startsWith('NEU') ? <Badge tone="info">neu</Badge> : null}</td>
                      {COMBOS.map(([s, th]) => <td key={s + th}><code className="ds-break">{t.values[s][th].css}</code></td>)}
                      <td className="ds-desc">{t.description.replace(/^NEU\. /, '')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        ))}
      </Main>
    </>
  );
}

renderPage({ current: 'tokens', title: 'Tokens', children: <Page /> });
