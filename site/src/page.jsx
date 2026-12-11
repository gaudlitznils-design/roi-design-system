// Gemeinsames Gerüst aller Doku- und Beispielseiten.
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../../dist/tokens.css';
import '../../components/fonts.css';
import '../../components/roi-of-ux.css';
import './topbar.css';
import './site.css';
import { mountTopbar, NAV } from './topbar.js';

export function renderPage({ current, base = '', title, children }) {
  mountTopbar({ current, base });
  if (title) document.title = `${title} · ROI of UX`;
  createRoot(document.getElementById('app')).render(
    <>
      {children}
      <Footer base={base} />
    </>
  );
}

export function Hero({ tone = 'yellow', eyebrow, title, lead, xl = false, children }) {
  return (
    <header className={`ds-hero ds-hero-${tone}`}>
      <div className="ds-wrap">
        {eyebrow ? <p className="ds-eyebrow">{eyebrow}</p> : null}
        <h1 className={xl ? 'ds-h1 ds-h1-xl' : 'ds-h1'}>{title}</h1>
        {lead ? <p className="ds-lead">{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}

export function Main({ children }) {
  return (
    <main id="inhalt" tabIndex={-1} className="ds-main">
      <div className="ds-wrap">{children}</div>
    </main>
  );
}

export function Section({ id, title, intro, children }) {
  return (
    <section className="ds-section" id={id} aria-labelledby={id ? `${id}-h` : undefined}>
      <h2 className="ds-h2" id={id ? `${id}-h` : undefined}>{title}</h2>
      {intro ? <p className="ds-intro">{intro}</p> : null}
      {children}
    </section>
  );
}

export function Code({ children, label }) {
  return <pre className="ds-code" tabIndex={0} aria-label={label || 'Codebeispiel'}><code>{children}</code></pre>;
}

export function Footer({ base = '' }) {
  return (
    <footer className="ds-foot">
      <div className="ds-wrap ds-foot-row">
        <p className="ds-foot-brand">ROI of UX</p>
        <nav aria-label="Fußnavigation">
          <ul>
            {NAV.flatMap(g => g.items).filter((_, i) => [0, 4, 6, 10].includes(i)).map(it => (
              <li key={it.id}><a href={base + it.href}>{it.label}</a></li>
            ))}
          </ul>
        </nav>
        <p className="ds-foot-copy">Designsystem mit zwei Stilen · ux und business</p>
      </div>
    </footer>
  );
}
