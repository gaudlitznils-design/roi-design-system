import React from 'react';
import { renderPage, Hero, Main, Section } from '../page.jsx';
import { Button, Chip, SelectCard, Badge, Chain, Notice, TopicCard, Band, InfoTip, TextLink } from '../../../components/roi-of-ux.js';
import { useDsState, tokens } from '../data.js';

const CES = 'Misst, wie leicht Kunden eine Aufgabe erledigen konnten, per Kurzumfrage auf einer Skala von 1 bis 7.';

function Specimen({ style }) {
  const { theme } = useDsState();
  // Jeder Teilbaum trägt beide Attribute; data-theme-follow übernimmt den Farbmodus vom Umschalter.
  return (
    <div className="ds-compare-col" data-style={style} data-theme={theme} data-theme-follow="">
      <p className="ds-label">data-style="{style}"</p>
      <h2 className="ds-compare-title">{style === 'ux' ? 'UX' : 'Business'}</h2>
      <Band tone="yellow" title="Gutes Design zahlt sich aus." text="Sag es so, dass das Management zuhört.">
        <Button variant="primary">Finder starten</Button>
      </Band>
      <div className="ds-row">
        <Button variant="primary">Zum Ergebnis</Button>
        <Button>Als Satz kopieren</Button>
        <Button disabled>Deaktiviert</Button>
      </div>
      <div className="ds-row">
        <Chip selected>Mehr Weißraum</Chip>
        <Chip>Formular kürzen</Chip>
        <Chip kpiType="both">Customer Effort Score</Chip>
      </div>
      <div className="ds-stack">
        <SelectCard label="Bessere Übersicht" selected />
        <SelectCard label="Customer Effort Score" meta="indirekt" kpiType="both" info={CES} />
      </div>
      <Chain measure="Mehr Weißraum" effect="Bessere Übersicht" kpi="CES" vertical />
      <div className="ds-row">
        <Badge tone="ok" dot>direkt messbar</Badge>
        <Badge tone="caution" dot>indirekt</Badge>
        <Badge tone="highlight">Bald</Badge>
        <Badge tone="info">Info</Badge>
      </div>
      <Notice title="Formuliere ‚trägt dazu bei‘ statt ‚führt zu‘." role="note" />
      <TopicCard title="Business-KPIs erklärt" text="BWL-Grundlagen und gängige Kennzahlen." href="komponenten.html#topiccard" />
      <Band tone="blue" title="Wirkungshebel-Finder" text="Von der Designidee zum Business-Argument.">
        <Button>Ausprobieren</Button>
      </Band>
      <p style={{ margin: 0 }}>Text mit <TextLink href="farben.html">Link zu den Farben</TextLink> und Info <InfoTip label="Customer Effort Score" text={CES} />.</p>
    </div>
  );
}

const DIFFS = ['font-display', 'fw-display', 'ls-display', 'red', 'yellow', 'blue', 'contour', 'contour-width', 'border-width-control', 'radius-m', 'radius-l', 'shadow-control', 'shadow-card', 'hover-lift', 'band-yellow-bg', 'band-pattern', 'show-illustration'];

function Page() {
  const { theme } = useDsState();
  const by = Object.fromEntries(tokens.map(t => [t.name, t]));
  return (
    <>
      <Hero tone="blue" eyebrow="Zwei Stile" title="Stile im Vergleich" lead="Dieselben Bausteine, derselbe Code, andere Token-Werte. Links ux, rechts business, beide im gerade gewählten Farbmodus." />
      <Main>
        <div className="ds-compare">
          <Specimen style="ux" />
          <Specimen style="business" />
        </div>
        <Section id="unterschiede" title="Was sich ändert" intro="Ein Auszug der Tokens, die den Unterschied machen. Alle Werte stehen in der Token-Tabelle.">
          <div className="ds-table-wrap" tabIndex={0} role="region" aria-label="Tabelle der Unterschiede">
            <table className="ds-table">
              <thead><tr><th>Token</th><th>ux</th><th>business</th></tr></thead>
              <tbody>
                {DIFFS.map(n => by[n] && (
                  <tr key={n}>
                    <td><code className="ds-inline">--{n}</code></td>
                    <td><code className="ds-break">{by[n].values.ux[theme].raw}</code></td>
                    <td><code className="ds-break">{by[n].values.business[theme].raw}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </Main>
    </>
  );
}

renderPage({ current: 'vergleich', title: 'Stile im Vergleich', children: <Page /> });
