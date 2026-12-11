import React from 'react';
import { renderPage, Hero, Main, Section } from '../page.jsx';
import { byName, useDsState, STYLE_LABEL } from '../data.js';

const STYLES = [
  ['display-xxl', 'display', 'ROI of UX', 'Name auf dem Cover.'],
  ['display-xl', 'display', 'ROI of UX', 'Nur der Seitentitel der Startseite. Mobil kleiner.'],
  ['display', 'display', 'Übersetze deine Designidee', 'H1 jeder Seite.'],
  ['display-l', 'display', 'Gutes Design zahlt sich aus.', 'Titel im Band.'],
  ['display-m', 'display', 'Wo willst du einsteigen?', 'H2 von Abschnitten, Titel des Ergebnisbereichs.'],
  ['display-s', 'display', 'Business-KPIs erklärt', 'Titel von Themenkarten.'],
  ['title', 'sans', 'Wirkung beim Nutzer', 'H3, Spaltentitel, Kartenbeschriftung.'],
  ['lead', 'sans', 'Wähle, was du änderst und welche Kennzahl sich bewegt.', 'Einleitungstext unter H1.'],
  ['sentence', 'sans', 'Wir nutzen mehr Weißraum, um eine bessere Übersicht zu erreichen.', 'Der Stakeholder-Satz des Finders.'],
  ['body-l', 'sans', 'Bessere Übersicht', 'Kettenglied, Markenname.'],
  ['body', 'sans', 'Kurzumfrage direkt nach der Kernaufgabe.', 'Fließtext und Bedienelemente.'],
  ['ui', 'sans', 'Als Satz kopieren', 'Buttons, Chips, Navigation.'],
  ['body-s', 'sans', 'Viele Faktoren beeinflussen diese Kennzahl.', 'Hinweise, Metadaten, Fußzeile.'],
  ['small', 'sans', 'indirekt · umsatzsteigernd', 'Metadaten unter Auswahlkarten.'],
  ['label', 'sans', 'Business-KPI', 'Versal-Labels über Werten.']
];

const val = (n, s) => (byName[n] ? byName[n].values[s.style][s.theme].raw : null);

function Row({ name, family, sample, usage, state }) {
  const isDisplay = family === 'display';
  const fs = `var(--fs-${name})`;
  const lh = byName[`lh-${name}`] ? `var(--lh-${name})` : 1.4;
  const fw = byName[`fw-${name}`] ? `var(--fw-${name})` : isDisplay ? 'var(--fw-display)' : name === 'ui' ? 600 : 400;
  const style = { margin: 0, fontFamily: isDisplay ? 'var(--font-display)' : 'var(--font-sans)', fontSize: fs, lineHeight: lh, fontWeight: fw, letterSpacing: isDisplay ? 'var(--ls-display)' : name === 'label' ? 'var(--ls-label)' : undefined, textTransform: name === 'label' ? 'uppercase' : undefined, overflowWrap: 'anywhere' };
  const mob = byName[`fs-${name}`]?.mobile?.[state.style];
  return (
    <div className="ds-type-row">
      <p style={style}>{sample}</p>
      <div className="ds-type-meta">
        <strong>{name}</strong>
        <span>{isDisplay ? `--font-display (${state.style === 'ux' ? 'Boogaloo' : 'Inter'})` : '--font-sans (Inter)'}</span>
        <span>Größe {val(`fs-${name}`, state)}{mob ? ` · mobil ${mob}` : ''}</span>
        <span>Zeile {val(`lh-${name}`, state) ?? '1.4'} · Gewicht {val(`fw-${name}`, state) ?? (isDisplay ? val('fw-display', state) : name === 'ui' ? '600' : '400')}</span>
        <span>{usage}</span>
      </div>
    </div>
  );
}

function Page() {
  const state = useDsState();
  return (
    <>
      <Hero tone="yellow" eyebrow="Grundlagen" title="Typografie" lead="Zwei Schriften, selbst gehostet. Überschriften über --font-display: im Stil ux Boogaloo, im Stil business Inter 600/700 mit etwas engerer Laufweite. Alles andere in Inter." />
      <Main>
        <Section id="familien" title="Schriftfamilien">
          <div className="ds-grid-2">
            <div className="ds-panel-flat">
              <p className="ds-label">--font-display · {STYLE_LABEL[state.style]}</p>
              <p style={{ margin: 'var(--space-2) 0', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-display)', fontSize: 'var(--fs-display-m)', lineHeight: 'var(--lh-display-m)', letterSpacing: 'var(--ls-display)' }}>Aa Bb Cc 123</p>
              <p className="ds-muted ds-small" style={{ margin: 0 }}>{val('font-display', state)}</p>
            </div>
            <div className="ds-panel-flat">
              <p className="ds-label">--font-sans</p>
              <p style={{ margin: 'var(--space-2) 0', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 'var(--fs-display-m)', lineHeight: 'var(--lh-display-m)' }}>Aa Bb Cc 123</p>
              <p className="ds-muted ds-small" style={{ margin: 0 }}>{val('font-sans', state)}</p>
            </div>
          </div>
        </Section>
        <Section id="stile" title="Schriftstile" intro="Jeder Stil ist ein Satz aus --fs-*, --lh-* und --fw-*. Die Werte rechts gelten für den gerade gewählten Stil.">
          <div>
            {STYLES.map(([n, f, s, u]) => <Row key={n} name={n} family={f} sample={s} usage={u} state={state} />)}
          </div>
        </Section>
        <Section id="regeln" title="Regeln">
          <ul className="ds-rules ds-text">
            <li>Boogaloo nur für Überschriften ab 24px; nie fett, kursiv oder in Versalien. Im Stil business übernimmt Inter mit --fw-display-*.</li>
            <li>Inter für alles andere: title, lead, sentence, body, body-s, label (Versalien, 0.06em).</li>
            <li>Mobil (unter 760px) werden display-xl, display, display-m, lead und sentence kleiner; die Werte stehen in den Tokens.</li>
            <li>Beide Schriften liefert die Website selbst aus, ohne Verbindung zu Google.</li>
          </ul>
        </Section>
      </Main>
    </>
  );
}

renderPage({ current: 'typografie', title: 'Typografie', children: <Page /> });
