import React from 'react';
import { renderPage, Main } from '../page.jsx';
import { Button, TopicCard, Band, Badge, InfoTip, TextLink } from '../../../components/roi-of-ux.js';

const TOPICS = [
  ['Die Zielgruppe', 'Wer entscheidet und was überzeugt.', false],
  ['Kommunikation', 'Botschaften, die ankommen und hängen bleiben.', false],
  ['Business-KPIs erklärt', 'BWL-Grundlagen und gängige Kennzahlen.', false],
  ['Wirkungshebel-Finder', 'Von der Designidee zum Business-Argument.', false],
  ['UX Phrase Translator', 'UX-Sätze in Management-Sprache.', true],
  ['Partner', 'Weitere Stimmen zum Thema.', true]
];

function Page() {
  return (
    <>
      <header className="ds-hero ds-hero-yellow lp-hero">
        <div className="ds-wrap lp-hero-inner">
          <div>
            <p className="ds-eyebrow">Vortrag · 45 Minuten</p>
            <h1 className="ds-h1 ds-h1-xl">ROI of UX</h1>
            <p className="ds-lead">Gutes Design zahlt sich aus. Sag es so, dass das Management zuhört: mit Wirkungsketten, Kennzahlen und Beispielen aus echten Projekten.</p>
            <div className="ds-hero-actions">
              <Button variant="primary" size="lg" href="../finder/index.html">Finder starten</Button>
              <Button href="#themen">Themen ansehen</Button>
            </div>
          </div>
          <div className="lp-figure" aria-hidden="true">
            <svg viewBox="0 0 320 220" width="100%" height="100%">
              <rect className="mk-blue" x="150" y="40" width="160" height="170" rx="16" />
              <rect className="mk-red" x="40" y="10" width="80" height="40" rx="12" />
              <rect className="mk-yellow lp-stroke" x="10" y="70" width="150" height="140" rx="16" />
              <rect className="mk-red" x="60" y="146" width="40" height="6" rx="3" />
              <rect className="mk-red" x="120" y="146" width="80" height="6" rx="3" />
              <circle className="lp-cut" cx="50" cy="149" r="18" />
              <circle className="lp-cut" cx="115" cy="149" r="18" />
              <circle className="lp-cut" cx="230" cy="149" r="18" />
            </svg>
          </div>
        </div>
      </header>
      <Main>
        <section className="ds-section" id="themen" aria-labelledby="themen-h">
          <h2 className="ds-h2" id="themen-h">Wo willst du einsteigen?</h2>
          <p className="ds-intro">Sechs Themen aus dem Vortrag. Seiten ohne Inhalt tragen das Etikett „Bald“.</p>
          <ul className="ds-grid lp-topics">
            {TOPICS.map(([t, x, soon]) => (
              <li key={t}><TopicCard title={t} text={x} href={soon ? '#themen' : '../finder/index.html'} soon={soon} className="ds-fill" /></li>
            ))}
          </ul>
        </section>
      </Main>
      <Band tone="blue" title="Von der Designidee zum Business-Argument" text="Drei Klicks: Maßnahme, Wirkung, Kennzahl. Heraus kommt ein Satz, den das Management versteht." className="lp-band">
        <Button variant="primary" href="../finder/index.html">Wirkungshebel-Finder ausprobieren</Button>
      </Band>
      <Main>
        <section className="ds-section" aria-labelledby="warum-h">
          <h2 className="ds-h2" id="warum-h">Warum das zählt</h2>
          <div className="ds-grid-3" style={{ marginTop: 'var(--space-6)' }}>
            <div className="ds-panel">
              <p className="ds-label">Sprache</p>
              <h3 className="ds-h3">Kennzahlen statt Bauchgefühl</h3>
              <p>Designentscheidungen wirken auf KPIs wie Conversion Rate oder Cost per Ticket <InfoTip label="Cost per Ticket" text="Durchschnittliche Kosten, um eine Kundenanfrage im Support zu lösen." />.</p>
            </div>
            <div className="ds-panel">
              <p className="ds-label">Kette</p>
              <h3 className="ds-h3">Maßnahme, Wirkung, KPI</h3>
              <p>Jede Wirkungskette verbindet, was du änderst, mit dem, was das Business misst.</p>
            </div>
            <div className="ds-panel">
              <p className="ds-label">Ehrlich</p>
              <h3 className="ds-h3">Direkt oder als Trend</h3>
              <p><Badge tone="ok" dot>direkt messbar</Badge> oder <Badge tone="caution" dot>indirekt</Badge>: beides ist ein Argument, wenn du es richtig benennst.</p>
            </div>
          </div>
          <p className="ds-muted" style={{ marginTop: 'var(--space-6)' }}>Mehr Hintergrund im <TextLink href="../komponenten.html">Designsystem</TextLink>.</p>
        </section>
      </Main>
    </>
  );
}

renderPage({ current: 'landingpage', base: '../', title: 'Landingpage', children: <Page /> });
