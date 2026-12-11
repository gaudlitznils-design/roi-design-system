import React, { useState } from 'react';
import { renderPage, Hero, Main } from '../page.jsx';
import { Button, Chip, SelectCard, InfoTip, Notice, Badge } from '../../../components/roi-of-ux.js';

const AREAS = ['Onboarding', 'Checkout', 'Suche', 'Formulare', 'Support-Center', 'Dashboard'];
const GOALS = [
  { id: 'umsatz', label: 'Mehr Umsatz', meta: 'umsatzsteigernd', type: 'revenue', info: 'Ziele, die Abschlüsse, Warenkorb oder Wiederkauf erhöhen.' },
  { id: 'kosten', label: 'Weniger Kosten', meta: 'kostensenkend', type: 'cost', info: 'Ziele, die Support, Fehler oder Nacharbeit verringern.' },
  { id: 'beides', label: 'Beides', meta: 'umsatzsteigernd & kostensenkend', type: 'both', info: 'Ziele, die auf Umsatz und Kosten wirken, z. B. Zufriedenheit.' }
];
const AUDIENCE = ['Geschäftsführung', 'Produktmanagement', 'Vertrieb', 'IT-Leitung'];

function Page() {
  const [areas, setAreas] = useState(['Checkout']);
  const [goal, setGoal] = useState('umsatz');
  const [audience, setAudience] = useState('Geschäftsführung');
  const [project, setProject] = useState('');
  const [sent, setSent] = useState(false);
  const toggle = a => setAreas(s => (s.includes(a) ? s.filter(x => x !== a) : [...s, a]));
  const goalLabel = GOALS.find(g => g.id === goal)?.label;
  const ready = areas.length > 0 && project.trim().length > 0;
  const reset = () => { setAreas([]); setGoal('umsatz'); setAudience('Geschäftsführung'); setProject(''); setSent(false); };

  return (
    <>
      <Hero tone="yellow" eyebrow="Beispiel" title="Argument vorbereiten" lead="Wähle Bereich, Ziel und Publikum. Rechts entsteht der Satz für dein nächstes Gespräch mit dem Management." />
      <Main>
        <div className="fm-layout">
          <form className="ds-stack" style={{ gap: 'var(--space-8)' }} onSubmit={e => { e.preventDefault(); setSent(true); }} aria-label="Argument vorbereiten">
            <div className="ds-field">
              <label htmlFor="projekt">Projekt</label>
              <input id="projekt" className="ds-input" placeholder="z. B. Relaunch Kundenportal" value={project} onChange={e => setProject(e.target.value)} autoComplete="off" />
              <span className="ds-hint">Ein Name genügt.</span>
            </div>

            <fieldset className="ds-fieldset">
              <legend>Bereiche (Mehrfachauswahl)</legend>
              <div className="fm-chip-row">
                {AREAS.map(a => <Chip key={a} selected={areas.includes(a)} onClick={() => toggle(a)}>{a}</Chip>)}
                <Chip kpiType="both" info="Kennzahl für die Mühe, die eine Aufgabe kostet. Kurzumfrage mit Skala von 1 bis 7." selected={areas.includes('Customer Effort')} onClick={() => toggle('Customer Effort')}>Customer Effort</Chip>
              </div>
            </fieldset>

            <fieldset className="ds-fieldset">
              <legend>Ziel</legend>
              <div className="fm-cards">
                {GOALS.map(g => <SelectCard key={g.id} label={g.label} meta={g.meta} kpiType={g.type} info={g.info} selected={goal === g.id} onClick={() => setGoal(g.id)} />)}
              </div>
            </fieldset>

            <fieldset className="ds-fieldset">
              <legend>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Publikum <InfoTip label="Publikum" text="Wer die Entscheidung trifft. Danach richtet sich, welche Kennzahl zuerst genannt wird." /></span>
              </legend>
              <div className="fm-cards">
                {AUDIENCE.map(a => <SelectCard key={a} label={a} selected={audience === a} onClick={() => setAudience(a)} />)}
              </div>
            </fieldset>

            <div className="ds-field">
              <label htmlFor="notiz">Notiz</label>
              <textarea id="notiz" className="ds-input" placeholder="Was soll im Gespräch auf jeden Fall vorkommen?" />
            </div>

            <div className="ds-row">
              <Button type="submit" variant="primary" disabled={!ready}>Argument erstellen</Button>
              <Button type="button" onClick={reset}>Zurücksetzen</Button>
              <Button type="button" disabled>Als PDF (bald)</Button>
            </div>
            {!ready ? <p className="ds-muted ds-small" style={{ margin: 0 }}>Gib ein Projekt an und wähle mindestens einen Bereich.</p> : null}
          </form>

          <aside className="fm-summary" aria-label="Zusammenfassung">
            <div className="fm-summary-box" aria-live="polite">
              <h2>Dein Argument</h2>
              <p>
                Mit <strong>{project.trim() || '[Projekt]'}</strong> verbessern wir <strong>{areas.length ? areas.join(', ') : '[Bereich]'}</strong> und zahlen auf <strong>{goalLabel}</strong> ein, wichtig für <strong>{audience}</strong>.
              </p>
              {sent ? <Badge tone="ok" dot>Erstellt</Badge> : <Badge tone="neutral">Entwurf</Badge>}
            </div>
            <div style={{ marginTop: 'var(--space-5)' }}>
              <Notice title="Nenne eine Kennzahl, die das Publikum schon kennt." role="note" />
            </div>
          </aside>
        </div>
      </Main>
    </>
  );
}

renderPage({ current: 'formular', base: '../', title: 'Formular und Auswahl', children: <Page /> });
