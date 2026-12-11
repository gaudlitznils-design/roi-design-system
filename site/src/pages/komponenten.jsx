import React, { useState } from 'react';
import { renderPage, Hero, Main, Code } from '../page.jsx';
import { Button, TextLink, Chip, SelectCard, Badge, KpiIcons, InfoTip, Chain, Notice, TopicCard, Band, Cover } from '../../../components/roi-of-ux.js';
import { readme } from '../data.js';
import { parseReadme, Md } from '../md.jsx';

const CES = 'Misst, wie leicht Kunden eine Aufgabe erledigen konnten, per Kurzumfrage auf einer Skala von 1 bis 7.';

function State({ label, children }) {
  return (
    <div className="ds-state">
      <span className="ds-label">{label}</span>
      {children}
    </div>
  );
}

function ChipDemo() {
  const [sel, setSel] = useState(['Mehr Weißraum']);
  const toggle = x => setSel(s => (s.includes(x) ? s.filter(y => y !== x) : [...s, x]));
  return (
    <div className="ds-row">
      {['Mehr Weißraum', 'Formular kürzen', 'Ladezeit verkürzen'].map(x => (
        <Chip key={x} selected={sel.includes(x)} onClick={() => toggle(x)}>{x}</Chip>
      ))}
      <Chip kpiType="both" info={CES} selected={sel.includes('CES')} onClick={() => toggle('CES')}>Customer Effort Score</Chip>
    </div>
  );
}

function CardDemo() {
  const [sel, setSel] = useState('Bessere Übersicht');
  return (
    <div className="ds-stack" style={{ maxWidth: 440 }}>
      {['Bessere Übersicht', 'Schnelleres Finden'].map(x => <SelectCard key={x} label={x} selected={sel === x} onClick={() => setSel(x)} />)}
      <SelectCard label="Customer Effort Score" meta="indirekt" kpiType="both" info={CES} selected={sel === 'CES'} onClick={() => setSel('CES')} />
    </div>
  );
}

const COMPONENTS = [
  {
    name: 'Button', group: 'Aktionen',
    demo: () => (
      <>
        <div className="ds-stage">
          <State label="Primary"><Button variant="primary">Zum Ergebnis</Button></State>
          <State label="Primary, groß"><Button variant="primary" size="lg">Finder starten</Button></State>
          <State label="Secondary"><Button>Als Satz kopieren</Button></State>
        </div>
        <div className="ds-stage">
          <State label="Hover"><Button variant="primary" className="is-hover">Zum Ergebnis</Button></State>
          <State label="Hover"><Button className="is-hover">Neu starten</Button></State>
          <State label="Gedrückt"><Button className="is-active">Neu starten</Button></State>
          <State label="Fokus"><Button className="is-focus">Neu starten</Button></State>
          <State label="Deaktiviert"><Button variant="primary" disabled>Weiter zu Wirkung</Button></State>
        </div>
      </>
    ),
    code: `<Button variant="primary" size="lg">Finder starten</Button>
<Button onClick={copy}>Als Satz kopieren</Button>
<Button variant="primary" disabled>Weiter zu Wirkung</Button>`
  },
  {
    name: 'TextLink', group: 'Aktionen',
    demo: () => (
      <div className="ds-stage">
        <State label="Standard"><p style={{ margin: 0 }}>Mehr dazu in der <TextLink href="#textlink">Datenschutzerklärung</TextLink>.</p></State>
        <State label="Hover"><p style={{ margin: 0 }}>Mehr dazu in der <TextLink href="#textlink" className="is-hover">Datenschutzerklärung</TextLink>.</p></State>
        <State label="Fokus"><p style={{ margin: 0 }}>Mehr dazu in der <TextLink href="#textlink" className="is-focus">Datenschutzerklärung</TextLink>.</p></State>
      </div>
    ),
    code: `<TextLink href="/datenschutz">Datenschutzerklärung</TextLink>`
  },
  {
    name: 'Chip', group: 'Auswahl',
    demo: () => (
      <>
        <div className="ds-stage"><ChipDemo /></div>
        <div className="ds-stage">
          <State label="Ungewählt"><Chip>Formular kürzen</Chip></State>
          <State label="Hover"><Chip className="is-hover">Formular kürzen</Chip></State>
          <State label="Fokus"><Chip className="is-focus">Formular kürzen</Chip></State>
          <State label="Gewählt"><Chip selected>Mehr Weißraum</Chip></State>
          <State label="Deaktiviert"><Chip disabled>Bald verfügbar</Chip></State>
        </div>
      </>
    ),
    code: `<Chip selected={on} onClick={toggle}>Mehr Weißraum</Chip>
<Chip kpiType="both" info="Misst, wie leicht …">Customer Effort Score</Chip>`
  },
  {
    name: 'SelectCard', group: 'Auswahl',
    demo: () => (
      <>
        <div className="ds-stage"><CardDemo /></div>
        <div className="ds-stage">
          <State label="Hover"><div style={{ width: 260 }}><SelectCard label="Schnelleres Finden" className="is-hover" /></div></State>
          <State label="Fokus"><div style={{ width: 260 }}><SelectCard label="Schnelleres Finden" className="is-focus" /></div></State>
          <State label="Gewählt"><div style={{ width: 260 }}><SelectCard label="Bessere Übersicht" selected /></div></State>
          <State label="Deaktiviert"><div style={{ width: 260 }}><SelectCard label="Noch nicht wählbar" disabled /></div></State>
        </div>
      </>
    ),
    code: `<SelectCard label="Bessere Übersicht" selected onClick={pick} />
<SelectCard label="Customer Effort Score" meta="indirekt" kpiType="both" info="Misst, wie leicht …" />`
  },
  {
    name: 'Badge', group: 'Status',
    demo: () => (
      <div className="ds-stage">
        <State label="ok"><Badge tone="ok" dot>direkt messbar</Badge></State>
        <State label="caution"><Badge tone="caution" dot>indirekt (als Trend belegen)</Badge></State>
        <State label="highlight"><Badge tone="highlight">Bald</Badge></State>
        <State label="info"><Badge tone="info">Info</Badge></State>
        <State label="neutral"><Badge tone="neutral">Entwurf</Badge></State>
      </div>
    ),
    code: `<Badge tone="ok" dot>direkt messbar</Badge>
<Badge tone="highlight">Bald</Badge>`
  },
  {
    name: 'Notice', group: 'Status',
    demo: () => (
      <div className="ds-stage"><Notice title="Formuliere ‚trägt dazu bei‘ statt ‚führt zu‘." role="note" /></div>
    ),
    code: `<Notice title="Formuliere ‚trägt dazu bei‘ statt ‚führt zu‘." role="note" />`
  },
  {
    name: 'KpiIcons', group: 'Information',
    demo: () => (
      <div className="ds-stage">
        {[['revenue', 'umsatzsteigernd'], ['cost', 'kostensenkend'], ['both', 'beides']].map(([t, l]) => (
          <span key={t} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><KpiIcons type={t} />{l}</span>
        ))}
      </div>
    ),
    code: `<KpiIcons type="both" />  {/* dekorativ; Bedeutung als Text daneben */}`
  },
  {
    name: 'InfoTip', group: 'Information',
    demo: () => (
      <div className="ds-stage" style={{ minHeight: 200, alignItems: 'flex-start' }}>
        <State label="Geschlossen"><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>Conversion Rate <InfoTip label="Conversion Rate" text="Anteil der Besuche, die zu einem Abschluss führen." /></span></State>
        <State label="Offen"><span className="ds-tip-flip" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>CES <InfoTip label="Customer Effort Score" text={CES} defaultOpen /></span></State>
      </div>
    ),
    code: `<InfoTip label="Customer Effort Score" text="Misst, wie leicht …" />`
  },
  {
    name: 'Chain', group: 'Finder',
    demo: () => (
      <div className="ds-stage ds-stage-col">
        <State label="Vollständig"><Chain measure="Mehr Weißraum" effect="Bessere Übersicht" kpi="Customer Effort Score" /></State>
        <State label="Teilweise offen"><Chain measure="Formular kürzen" /></State>
        <State label="Vertikal (mobil)"><Chain measure="Ladezeit verkürzen" effect="Weniger Abbrüche" vertical /></State>
      </div>
    ),
    code: `<Chain measure="Mehr Weißraum" effect="Bessere Übersicht" kpi="Customer Effort Score" />
<Chain measure="Formular kürzen" vertical />`
  },
  {
    name: 'TopicCard', group: 'Inhalt',
    demo: () => (
      <div className="ds-grid">
        <TopicCard title="Wirkungshebel-Finder" text="Von der Designidee zum Business-Argument." href="#topiccard" />
        <TopicCard title="Business-KPIs erklärt" text="BWL-Grundlagen und gängige Kennzahlen." href="#topiccard" soon />
        <TopicCard title="Hover" text="Die Karte hebt sich im Stil ux an." href="#topiccard" className="is-hover" />
        <TopicCard title="Fokus" text="Fokusring in der Interaktionsfarbe." href="#topiccard" className="is-focus" />
      </div>
    ),
    code: `<TopicCard title="Wirkungshebel-Finder" text="Von der Designidee …" href="finder/" />
<TopicCard title="Business-KPIs erklärt" text="…" soon />`
  },
  {
    name: 'Band', group: 'Inhalt',
    demo: () => (
      <div className="ds-grid-2">
        <Band tone="yellow" title="Gutes Design zahlt sich aus." text="Sag es so, dass das Management zuhört."><Button variant="primary">Finder starten</Button></Band>
        <Band tone="blue" title="Wirkungshebel-Finder" text="Von der Designidee zum Business-Argument."><Button variant="primary" className="is-focus">Ausprobieren</Button></Band>
      </div>
    ),
    code: `<Band tone="yellow" title="Gutes Design zahlt sich aus." text="…">
  <Button variant="primary">Finder starten</Button>
</Band>`
  },
  {
    name: 'Cover', group: 'Inhalt',
    demo: () => (
      <div className="ds-panel" style={{ padding: 0, overflow: 'hidden' }}><Cover as="p" /></div>
    ),
    code: `<Cover title="ROI of UX" tagline="Design-Wirkung in der Sprache des Managements." />`
  }
];

function Comp({ c }) {
  const { paras, rules } = parseReadme(readme(c.name));
  return (
    <section className="ds-section ds-comp" id={c.name.toLowerCase()} aria-labelledby={`${c.name}-h`}>
      <div className="ds-comp-head">
        <h2 className="ds-h2" id={`${c.name}-h`}>{c.name}</h2>
        <Badge tone="neutral">{c.group}</Badge>
      </div>
      {paras.map((p, i) => <p className="ds-text" key={i}><Md text={p} /></p>)}
      <div className="ds-stack" style={{ gap: 'var(--space-4)' }}>
        <c.demo />
      </div>
      <div className="ds-grid-2" style={{ marginTop: 'var(--space-5)', alignItems: 'start' }}>
        <div>
          <h3 className="ds-h3" style={{ marginBottom: 'var(--space-2)' }}>Code</h3>
          <Code label={`Codebeispiel ${c.name}`}>{`import { ${c.name} } from 'components/roi-of-ux.js';\n\n${c.code}`}</Code>
        </div>
        {rules.length ? (
          <div>
            <h3 className="ds-h3" style={{ marginBottom: 'var(--space-2)' }}>Regeln</h3>
            <ul className="ds-rules">{rules.map((r, i) => <li key={i}><Md text={r} /></li>)}</ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Page() {
  return (
    <>
      <Hero tone="yellow" eyebrow="Bausteine" title="Komponenten" lead="Zwölf React-Bausteine mit allen Varianten und Zuständen. Zustände wie Hover und Fokus sind hier fest gesetzt (Klassen is-hover, is-active, is-focus), damit du sie ohne Maus siehst." />
      <Main>
        <ul className="ds-toc" aria-label="Komponenten">
          {COMPONENTS.map(c => <li key={c.name}><a href={`#${c.name.toLowerCase()}`}>{c.name}</a></li>)}
        </ul>
        {COMPONENTS.map(c => <Comp key={c.name} c={c} />)}
      </Main>
    </>
  );
}

renderPage({ current: 'komponenten', title: 'Komponenten', children: <Page /> });
