import React from 'react';
import { renderPage, Hero, Main, Section } from '../page.jsx';
import { tokens, useDsState, contrastsFor, STYLE_LABEL, THEME_LABEL } from '../data.js';

const GROUPS = [
  { id: 'interaktion', title: 'Interaktion', intro: 'Haupt-Button, Links, Fokusring. Höchstens ein gefüllter Haupt-Button pro Ansicht. Nie für Auswahl, Fehler oder Dekoration. ux: Rot; business: dunkles Petrol.', names: ['red', 'red-hover', 'red-soft', 'on-red', 'link', 'focus-ring', 'button-primary-border'] },
  { id: 'hervorhebung', title: 'Hervorhebung', intro: 'Das Wichtigste einer Ansicht: Ergebnis, eingesetzte Bausteine, aktiver Schritt, „Bald“-Etikett, Bänder. Nur als Fläche, nie als Textfarbe. ux: volles Gelb; business: gedämpftes Gold.', names: ['yellow', 'yellow-soft', 'yellow-ink', 'on-yellow', 'band-yellow-bg', 'band-yellow-ink', 'band-yellow-line', 'band-yellow-pop', 'band-yellow-focus', 'highlight-line', 'highlight-pop'] },
  { id: 'wissen', title: 'Wissen und Information', intro: 'Erklärungen, Tooltips, KPI-Icons. Keine Links, keine Buttons. ux: Blau; business: kühles Blau-Grau.', names: ['blue', 'blue-soft', 'on-blue', 'band-blue-bg', 'band-blue-ink', 'band-blue-line', 'band-blue-pop', 'band-blue-focus', 'tip-border', 'tip-shadow'] },
  { id: 'status', title: 'Status', intro: 'Kein Markenfarbton. Immer mit Wort, bei caution zusätzlich mit Info-Symbol. Es gibt keine rote Fehlerfarbe.', names: ['ok', 'ok-soft', 'caution', 'caution-soft'] },
  { id: 'neutral', title: 'Flächen, Text und Linien', intro: 'Die neutrale Grundlage. Auf Gelb und Blau stehen on-yellow und on-blue, nie ink-muted.', names: ['surface', 'surface-raised', 'surface-sunk', 'ink', 'ink-muted', 'on-ink', 'line', 'line-strong', 'contour', 'control-border', 'shadow-color', 'button-secondary-hover-bg', 'button-secondary-hover-ink'] }
];

function Swatch({ t, state }) {
  const v = t.values[state.style][state.theme];
  const pairs = contrastsFor(t.name, state);
  const isAlias = v.css.startsWith('var(');
  return (
    <article className="ds-swatch">
      <div className="ds-swatch-chip" style={{ background: v.raw === 'initial' ? 'transparent' : `var(--${t.name})` }} aria-hidden="true" />
      <div className="ds-swatch-body">
        <span className="ds-swatch-name">{t.name}</span>
        <span className="ds-swatch-value">
          {v.raw === 'initial' ? 'initial – Kontur aus dem Kontext' : v.raw}
          {isAlias ? ` · Alias ${v.css.replace(/var\(--(.+)\)/, '$1')}` : ''}
        </span>
        <p className="ds-swatch-usage">{t.description.replace(/^NEU\. /, '')}</p>
        {pairs.length ? (
          <div className="ds-contrast" aria-label="Kontrast">
            {pairs.slice(0, 6).map(p => (
              <span key={p.fg + p.bg} className={p.ratio < p.min ? 'is-low' : ''} title={`${p.fg} auf ${p.bg}, Minimum ${p.min}:1`}>
                {p.fg === t.name ? `auf ${p.bg}` : `${p.fg} darauf`} {p.ratio.toFixed(1)}:1
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function Page() {
  const state = useDsState();
  const byName = Object.fromEntries(tokens.map(t => [t.name, t]));
  return (
    <>
      <Hero tone="blue" eyebrow="Grundlagen" title="Farben" lead="Farben nach Funktion, nicht nach Thema. Jede Kachel zeigt den Wert im gerade gewählten Stil und Farbmodus, wofür die Farbe gedacht ist und welche Kontraste sie erreicht." />
      <Main>
        <p className="ds-muted">Angezeigt: Stil <strong>{STYLE_LABEL[state.style]}</strong>, Farbmodus <strong>{THEME_LABEL[state.theme]}</strong>. Kontraste nach WCAG 2.1: Text ≥ 4,5:1, Rahmen, Fokus und Bedienelemente ≥ 3:1.</p>
        {GROUPS.map(g => (
          <Section key={g.id} id={g.id} title={g.title} intro={g.intro}>
            <div className="ds-swatches">
              {g.names.map(n => byName[n] && <Swatch key={n} t={byName[n]} state={state} />)}
            </div>
          </Section>
        ))}
        <Section id="regeln" title="Regeln für Farbe">
          <ul className="ds-rules ds-text">
            <li><strong>Interaktion sparsam.</strong> Höchstens ein gefüllter Haupt-Button pro Ansicht. Alles andere ist Schrift (link) oder der Fokusring.</li>
            <li><strong>Auswahl bleibt neutral.</strong> Ein gewählter Chip ist ink mit on-ink; eine gewählte Auswahlkarte surface-sunk mit Rand und Radio in ink.</li>
            <li><strong>Gelb und Blau sind Flächen.</strong> Text darauf ist immer on-yellow bzw. on-blue. Im Stil business sind Bänder ruhig (yellow-soft, blue-soft) mit ink.</li>
            <li><strong>Auf Bändern</strong> nehmen Konturen, Fokusring und Rahmen die Farbe der Fläche an (band-*-line, band-*-focus).</li>
            <li><strong>Status</strong> sagt „direkt messbar“ (ok) oder „indirekt, als Trend belegen“ (caution), immer mit Wort.</li>
            <li><strong>Rahmen von Bedienelementen</strong> sind control-border oder line-strong, beide ≥ 3:1.</li>
          </ul>
        </Section>
      </Main>
    </>
  );
}

renderPage({ current: 'farben', title: 'Farben', children: <Page /> });
