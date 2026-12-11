# Band

Vollflächiger Bereich in `yellow` oder `blue` mit Rasterpunkten, die zur Textseite hin ausblenden. Für Seitenköpfe (im Wechsel wie die Folien) und gelegentliche Teaser zwischen weißem Inhalt.

- Alles im Band nimmt die Schriftfarbe der Fläche an: Text, Konturen, Fokusring (`on-yellow`, `on-blue`). Kein `ink-muted`, keine Textlinks.
- Rote Buttons im Band behalten ihre Farbe und bekommen die Kontur der Fläche.
- Nicht zwei Bänder derselben Farbe direkt untereinander.
- Der Nutzer liefert: `tone`, optional `title`, `text` und Inhalt (z. B. ein Button).
