import React from 'react';
import { renderPage, Hero, Main, Section } from '../page.jsx';
import { tokens, byName, useDsState } from '../data.js';
import { Band, Button } from '../../../components/roi-of-ux.js';

const v = (n, s) => byName[n]?.values[s.style][s.theme].raw;

function Page() {
  const s = useDsState();
  const spaces = tokens.filter(t => t.group === 'space');
  const radii = tokens.filter(t => t.group === 'radius');
  const shadows = tokens.filter(t => t.group === 'shadow');
  const borders = ['contour-width', 'border-width-control', 'border-width-highlight', 'border-width-thin', 'border-width-hairline', 'focus-width'];
  const effects = tokens.filter(t => t.group === 'effect');
  return (
    <>
      <Hero tone="blue" eyebrow="Grundlagen" title="Form & Raum" lead="Abstände, Radien, Schatten und Konturen. Abstände sind in beiden Stilen gleich; Radien, Schatten, Konturen und Effekte machen den Unterschied zwischen Pop-Art und ruhigem Business-Stil." />
      <Main>
        <Section id="abstaende" title="Abstände" intro="Schritte von space-1 bis space-16. Seitenrand space-10, mobil space-4. Inhalt höchstens content-max breit.">
          <div className="ds-scale">
            {spaces.map(t => (
              <div className="ds-scale-row" key={t.name}>
                <code className="ds-inline">{t.name}</code>
                <span className="ds-small ds-muted">{v(t.name, s)}</span>
                <div className="ds-scale-bar" style={{ width: `var(--${t.name})` }} aria-hidden="true" />
              </div>
            ))}
          </div>
        </Section>

        <Section id="radien" title="Radien" intro="radius-m für Buttons, Felder, Auswahlkarten; radius-l für Karten; radius-xl für große Flächen; radius-pill für Chips und Badges. Im Stil business kleiner.">
          <div className="ds-grid-4">
            {radii.map(t => (
              <div key={t.name}>
                <div className="ds-demo-box" style={{ borderRadius: `var(--${t.name})`, border: 'var(--border-width-control) solid var(--line-strong)' }}>{v(t.name, s)}</div>
                <p className="ds-demo-caption"><code className="ds-inline">{t.name}</code> <span className="ds-muted">{t.description.replace(/^NEU\. /, '')}</span></p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="schatten" title="Schatten" intro="Im Stil ux harte Comic-Schatten ohne Weichzeichnung in der Konturfarbe; im Stil business weiche, dezente Schatten nur an Karten und Tooltips, keine an Bedienelementen. Die Farbe kommt aus dem Kontext (--pop-c), auf Bändern aus der Fläche.">
          <div className="ds-grid-4">
            {shadows.map(t => (
              <div key={t.name}>
                <div className="ds-demo-box" style={{ borderRadius: 'var(--radius-l)', border: 'var(--border-width-hairline) solid var(--line)', boxShadow: `var(--${t.name}) var(--pop-c)` }}>{v(t.name, s) === '0 0 0' ? 'kein Schatten' : v(t.name, s)}</div>
                <p className="ds-demo-caption"><code className="ds-inline">{t.name}</code> <span className="ds-muted">{t.description.replace(/^NEU\. /, '').replace(/ \(.*\)\.?$/, '.')}</span></p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="konturen" title="Konturen und Rahmen" intro="contour-width an Karten, Spalten, Bändern und Bildrahmen; border-width-control an Buttons, Chips, Feldern und Auswahlkarten. Im Stil business durchgehend 1px.">
          <div className="ds-grid-3">
            {borders.map(n => (
              <div key={n}>
                <div className="ds-demo-box" style={{ borderRadius: 'var(--radius-m)', border: `var(--${n}) solid var(--${n === 'focus-width' ? 'focus-ring' : n === 'contour-width' ? 'contour' : 'control-border'})` }}>{v(n, s)}</div>
                <p className="ds-demo-caption"><code className="ds-inline">{n}</code> <span className="ds-muted">{byName[n].description.replace(/^NEU\. /, '').replace(/ \(.*\)\.?$/, '.')}</span></p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="effekte" title="Effekte" intro="Was Pop-Art ausmacht und im Stil business abgeschaltet ist: Rasterpunkte, Strahlen, Anheben beim Hover, Schieflagen und Illustrationen.">
          <div className="ds-table-wrap" tabIndex={0} role="region" aria-label="Tabelle Effekte">
            <table className="ds-table">
              <thead><tr><th>Token</th><th>ux</th><th>business</th><th>Wofür</th></tr></thead>
              <tbody>
                {effects.map(t => (
                  <tr key={t.name}>
                    <td><code className="ds-inline">--{t.name}</code></td>
                    <td><code className="ds-break">{t.values.ux.light.raw}</code></td>
                    <td><code className="ds-break">{t.values.business.light.raw}</code></td>
                    <td className="ds-desc">{t.description.replace(/^NEU\. /, '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="ds-grid-2" style={{ marginTop: 'var(--space-6)' }}>
            <Band tone="yellow" title="Band mit Raster" text="Rasterpunkte blenden zur Textseite aus.">
              <Button variant="primary">Haupt-Button</Button>
            </Band>
            <Band tone="blue" title="Band in Blau" text="Kontur und Fokus nehmen die Schriftfarbe an.">
              <Button>Nebenaktion</Button>
            </Band>
          </div>
        </Section>
      </Main>
    </>
  );
}

renderPage({ current: 'form', title: 'Form & Raum', children: <Page /> });
