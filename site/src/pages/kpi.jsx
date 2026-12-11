import React from 'react';
import { renderPage, Hero, Main, Section } from '../page.jsx';
import { Badge, KpiIcons, InfoTip, Notice, Chain, Button } from '../../../components/roi-of-ux.js';

const KPIS = [
  { name: 'Conversion Rate', value: '3,8 %', delta: '+0,6 Punkte', type: 'revenue', status: 'ok', info: 'Anteil der Besuche, die zu einem Abschluss führen.' },
  { name: 'Cost per Ticket', value: '7,40 €', delta: '−1,10 €', type: 'cost', status: 'ok', info: 'Durchschnittliche Kosten, um eine Kundenanfrage im Support zu lösen.' },
  { name: 'Customer Effort Score', value: '5,6 / 7', delta: '+0,4', type: 'both', status: 'caution', info: 'Misst, wie leicht Kunden eine Aufgabe erledigen konnten, per Kurzumfrage auf einer Skala von 1 bis 7.' },
  { name: 'Abbruchrate Formular', value: '18 %', delta: '−7 Punkte', type: 'revenue', status: 'ok', info: 'Anteil der Personen, die ein begonnenes Formular nicht abschicken.' },
  { name: 'Net Promoter Score', value: '+31', delta: '+5', type: 'both', status: 'caution', info: 'Bereitschaft, das Produkt weiterzuempfehlen, von −100 bis +100.' },
  { name: 'Time on Task', value: '1:42 min', delta: '−38 s', type: 'cost', status: 'ok', info: 'Zeit, die eine Person für eine Kernaufgabe braucht.' }
];
const TYPE = { revenue: 'umsatzsteigernd', cost: 'kostensenkend', both: 'umsatzsteigernd und kostensenkend' };

function KpiCard({ k }) {
  return (
    <article className="ds-panel kpi-card">
      <div className="kpi-head">
        <KpiIcons type={k.type} />
        <h3 className="ds-h3">{k.name}</h3>
        <InfoTip label={k.name} text={k.info} />
      </div>
      <p className="kpi-value">{k.value}</p>
      <p className="kpi-delta">{k.delta} <span className="ds-muted">seit Relaunch</span></p>
      <div className="ds-row">
        <Badge tone={k.status} dot>{k.status === 'ok' ? 'direkt messbar' : 'indirekt (als Trend belegen)'}</Badge>
        <span className="rx-sr">{TYPE[k.type]}</span>
      </div>
    </article>
  );
}

function Page() {
  return (
    <>
      <Hero tone="blue" eyebrow="Beispiel" title="KPI-Übersicht" lead="Was der Relaunch des Kundenportals bewegt hat. Sechs Kennzahlen, jede mit Typ, Erklärung und Status.">
        <div className="ds-hero-actions"><Button variant="primary" href="../finder/index.html">Eigene Kette bauen</Button></div>
      </Hero>
      <Main>
        <Section id="kennzahlen" title="Kennzahlen im Quartal" intro="Blau steht für Wissen: Icons zeigen den Typ, das Info-Symbol erklärt die Kennzahl.">
          <div className="kpi-legend ds-small ds-muted">
            <span><KpiIcons type="revenue" /> umsatzsteigernd</span>
            <span><KpiIcons type="cost" /> kostensenkend</span>
            <span><KpiIcons type="both" /> beides</span>
          </div>
          <div className="ds-grid-3">
            {KPIS.map(k => <KpiCard key={k.name} k={k} />)}
          </div>
        </Section>
        <Section id="kette" title="Wie es dazu kam" intro="Die Wirkungskette hinter dem stärksten Effekt.">
          <div className="ds-panel">
            <Chain measure="Formular kürzen" effect="Weniger Abbrüche" kpi="Conversion Rate" />
          </div>
        </Section>
        <Section id="hinweis" title="Lesehilfe">
          <div className="ds-stack">
            <Notice title="Indirekte Kennzahlen als Trend über mehrere Monate belegen, nicht als Einzelwert." role="note" />
            <Notice title="Formuliere ‚trägt dazu bei‘ statt ‚führt zu‘." role="note" />
          </div>
        </Section>
        <Section id="tabelle" title="Alle Werte">
          <div className="ds-table-wrap" tabIndex={0} role="region" aria-label="Tabelle aller Werte">
            <table className="ds-table">
              <thead><tr><th>Kennzahl</th><th>Typ</th><th>Wert</th><th>Veränderung</th><th>Status</th></tr></thead>
              <tbody>
                {KPIS.map(k => (
                  <tr key={k.name}>
                    <td><strong>{k.name}</strong></td>
                    <td>{TYPE[k.type]}</td>
                    <td>{k.value}</td>
                    <td>{k.delta}</td>
                    <td><Badge tone={k.status}>{k.status === 'ok' ? 'direkt' : 'indirekt'}</Badge></td>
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

renderPage({ current: 'kpi', base: '../', title: 'KPI-Übersicht', children: <Page /> });
