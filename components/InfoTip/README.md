# InfoTip

Info-Icon (Material Symbol `info`) hinter jeder KPI. Öffnet einen blauen Tooltip (`blue` mit `on-blue`, Comic-Kontur) mit einer kurzen Erklärung.

- Öffnet bei Hover, Tastaturfokus und Antippen; bleibt offen, solange Maus oder Fokus darauf sind; Escape oder Klick daneben schließt (WCAG 1.4.13).
- Der Button hat `aria-label` „Was ist …?“ und `aria-describedby` auf den Tooltip.
- Erklärung höchstens zwei kurze Sätze (≤ 180 Zeichen).
- Der Tooltip bleibt immer im sichtbaren Bereich.
- Der Nutzer liefert: `label` (Name der KPI) und `text`.
