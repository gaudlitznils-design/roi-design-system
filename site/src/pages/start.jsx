import React from 'react';
import { renderPage, Hero, Main, Section, Code } from '../page.jsx';
import { Button, TopicCard, Cover, Badge } from '../../../components/roi-of-ux.js';
import { useDsState, tokens, STYLE_LABEL, THEME_LABEL } from '../data.js';

function State() {
  const s = useDsState();
  return (
    <p className="ds-lead">
      Gerade aktiv: Stil <strong>{STYLE_LABEL[s.style]}</strong>, Farbmodus <strong>{THEME_LABEL[s.theme]}</strong>. Schalte oben um: Jede Seite folgt sofort.
    </p>
  );
}

const PRINCIPLES = [
  ['Farbe nach Funktion', 'Rot heißt Interaktion, Gelb Hervorhebung, Blau Wissen. Themen haben keine Farbe. Der Stil business behält die Rollen und tauscht nur die Werte: Petrol, gedämpftes Gold, Blau-Grau.'],
  ['Zwei Stile, eine Struktur', 'ux spricht UX-Designerinnen und -Designer an: Pop-Art mit Kontur, hartem Schatten, Rasterpunkten und Boogaloo. business spricht Management und Fachbereiche an: ruhig, sachlich, viel Weiß.'],
  ['Tokens statt fester Werte', 'Komponenten und Seiten nutzen nur CSS-Variablen. Ein Stil ist ein Satz Token-Werte. Ein Skript prüft das bei jedem Test.'],
  ['Zugänglich in jeder Kombination', 'Text mindestens 4,5:1, Bedienelemente und Rahmen mindestens 3:1, in Hell und Dunkel, in beiden Stilen. Der Build prüft die Paare, axe-core jede Seite.']
];

const PAGES = [
  ['Farben', 'Alle semantischen Farben mit Wert, Verwendung und Kontrast.', 'farben.html'],
  ['Typografie', 'Schriftstile von display-xxl bis label mit Werten.', 'typografie.html'],
  ['Form & Raum', 'Abstände, Radien, Schatten, Konturen und Effekte.', 'form.html'],
  ['Komponenten', 'Jeder Baustein mit Varianten, Zuständen, Code und Regeln.', 'komponenten.html'],
  ['Stile im Vergleich', 'Dieselben Bausteine nebeneinander in ux und business.', 'vergleich.html'],
  ['Tokens', 'Alle CSS-Variablen je Stil und Farbmodus zum Kopieren.', 'tokens.html']
];

function Page() {
  const groups = tokens.reduce((a, t) => ((a[t.group] = (a[t.group] || 0) + 1), a), {});
  return (
    <>
      <Hero tone="yellow" eyebrow="Designsystem" title="ROI of UX" xl lead="Bausteine, Farben und Regeln für alles, was Design-Wirkung in die Sprache des Managements übersetzt. Zwei Stile, ein System.">
        <State />
        <div className="ds-hero-actions">
          <Button variant="primary" size="lg" href="komponenten.html">Zu den Komponenten</Button>
          <Button href="vergleich.html">Stile vergleichen</Button>
        </div>
      </Hero>
      <Main>
        <Section id="stile" title="Zwei Stile, zwei Farbmodi" intro="Zwei Achsen, unabhängig voneinander. Damit gibt es vier Kombinationen; alle sind gleichwertig gepflegt.">
          <div className="ds-grid-2">
            <div className="ds-panel">
              <p className="ds-label">Stil</p>
              <h3 className="ds-h3">data-style="ux" | "business"</h3>
              <p>ux ist der Pop-Art-Stil des Vortrags, business ein ruhiger Stil für Stakeholder. Der Stil ändert Farben, Schrift, Konturen, Schatten, Radien und Effekte.</p>
            </div>
            <div className="ds-panel">
              <p className="ds-label">Farbmodus</p>
              <h3 className="ds-h3">data-theme="light" | "dark"</h3>
              <p>Hell und Dunkel gibt es in beiden Stilen. Der Farbmodus ändert nur Farben; Formen bleiben gleich.</p>
            </div>
          </div>
          <div style={{ marginTop: 'var(--space-6)' }}>
            <Code label="Stil und Farbmodus setzen">{`<html data-style="business" data-theme="dark">
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="components/roi-of-ux.css">

<!-- Jede Kombination ist verlinkbar: -->
index.html?style=business&theme=dark`}</Code>
          </div>
        </Section>

        <Section id="prinzipien" title="Prinzipien">
          <div className="ds-grid-2">
            {PRINCIPLES.map(([t, x]) => (
              <div className="ds-panel-flat" key={t}>
                <h3 className="ds-h3">{t}</h3>
                <p className="ds-muted" style={{ marginBottom: 0 }}>{x}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="cover" title="Das Zeichen" intro="Die Kette aus dem Logo: gelber Kreis, gelber Kreis, blauer Kreis, verbunden durch rote Stege. Im Stil business ist die Illustration ausgeblendet, weil sie ein Bild ist.">
          <div className="ds-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <Cover as="p" title="ROI of UX" tagline="Design-Wirkung in der Sprache des Managements." />
          </div>
        </Section>

        <Section id="inhalt-ueberblick" title="Was du hier findest">
          <ul className="ds-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {PAGES.map(([t, x, href]) => (
              <li key={t} style={{ display: 'flex' }}><TopicCard title={t} text={x} href={href} className="ds-fill" /></li>
            ))}
          </ul>
          <p className="ds-muted ds-small" style={{ marginTop: 'var(--space-6)' }}>
            {tokens.length} Tokens in {Object.keys(groups).length} Gruppen · Quelle im DTCG-Format unter <code className="ds-inline">tokens/</code> · <Badge tone="ok" dot>alle Kontraste geprüft</Badge>
          </p>
        </Section>
      </Main>
    </>
  );
}

renderPage({ current: 'start', title: 'Überblick', children: <Page /> });
