# Button

Startet eine Aktion oder führt zum nächsten Schritt. Comic-Stil: 2px Kontur in `contour`, harter Schatten 3px; Hover hebt an, Drücken senkt in den Schatten. **Primary** (`red` mit `on-red`) höchstens einmal pro Ansicht; alles andere **Secondary** (`surface-raised`, Hover gelb).

- Auf Gelb- und Blau-Bändern nimmt die Kontur die Schriftfarbe der Fläche an, damit der rote Button sich abhebt (Rot auf Blau allein: 1,3:1).
- Beschriftung nennt das Ziel: „Als Satz kopieren“, „Zur Startseite“.
- Mindesthöhe `touch-min`; `size="lg"` (52px, Schatten `pop-offset`) für den Haupt-Button im Seitenkopf.
- Deaktiviert: `surface-sunk`, Rand `line-strong`, ohne Schatten.
- Der Nutzer liefert: Beschriftung, `onClick` oder `href`, optional `variant`, `size`, `disabled`.
