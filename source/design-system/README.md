ROI of UX hilft UX- und UI-Designern, den Wert ihrer Arbeit im Management zu begründen. Das System übernimmt den Pop-Art-Stil des Vortrags „ROI of UX“: volles Rot, Gelb und Blau, dicke Comic-Konturen, harte Schatten, Rasterpunkte, Boogaloo für laute Überschriften und Inter für alles andere.

## Farben nach Funktion, nicht nach Thema

| Farbe | Funktion | Wofür | Nie |
|---|---|---|---|
| `red` | Interaktion | Haupt-Button, Links, Fokusring | Auswahl (Chips, Auswahlkarten), Fehler, Dekoration, Text auf Gelb oder Blau |
| `yellow` | Hervorhebung | das Wichtigste einer Ansicht: Ergebnis, eingesetzte Bausteine im Satz, aktiver Schritt, „Bald“-Etikett; Bänder | Textfarbe |
| `blue` | Wissen und Information | Erklärungen, Tooltips, Messansatz, KPI-Icons; Bänder | Links oder Buttons |

Themen haben keine Farbe. Jede Seite kann alles enthalten; die Farbe sagt nur, welche Rolle ein Element spielt.

### Regeln für Farbe

- **Rot sparsam.** Höchstens ein gefüllter roter Button pro Ansicht. Alles andere Rote ist Schrift (`link`) oder der Fokusring.
- **Auswahl bleibt neutral.** Ein gewählter Chip ist `ink` mit `on-ink`; eine gewählte Auswahlkarte `surface-sunk` mit Rand und Radio in `ink`.
- **Gelb und Blau sind Flächen.** Text darauf ist immer `on-yellow` bzw. `on-blue`, auch Einleitungen (kein `ink-muted` auf Farbe).
- **Hervorhebung auf Gelb** (z. B. eingesetzte Bausteine im Satz): fett mit 3px Unterstreichung in `on-yellow`; offene Platzhalter gestrichelt. Keine weißen Kästen im Fließtext.
- **Nebenaktionen** wie „Als Satz kopieren“ sind Secondary-Buttons, auch wenn sie das Ziel einer Ansicht sind. Rot bleibt für den einen Schritt, der weiterführt.
- **Bänder:** Seitenköpfe sind vollflächig gelb oder blau und wechseln in Menü-Reihenfolge wie die Folien im Vortrag. Zwischendurch darf ein ganzes Band in Gelb oder Blau stehen (z. B. ein Teaser). Weißer Inhalt dazwischen gibt Ruhe.
- **Auf Gelb und Blau** nehmen Konturen, Fokusring und Rahmen von Bedienelementen die Schriftfarbe der Fläche an (`on-yellow`, `on-blue`). Ein roter Button bleibt rot, bekommt aber diese Kontur: Rot allein hebt sich von Blau nicht ab (1,3:1). Links stehen nicht auf Farbe.
- **Status ist kein Markenfarbton.** `ok` und `caution` sagen „direkt messbar“ bzw. „indirekt, als Trend belegen“, immer mit Wort und, bei `caution`, mit Info-Symbol. Es gibt keine rote Fehlerfarbe.
- **Rahmen von Bedienelementen** sind `contour` (Chips, Felder, Buttons) oder `line-strong` (ungewählte Auswahlkarten, Radio), beide ≥ 3:1.
- **Fokus:** `focus-ring` (= `red`), 3px durchgezogen mit 3px Abstand; auf Bändern in der Schriftfarbe der Fläche.
- `yellow-soft`, `blue-soft`, `red-soft` sind ruhige Varianten für Ausnahmen, wenn die volle Farbe zu laut wäre.

### Pop-Art

- **Kontur:** `contour-width` (3px) in `contour` an Spalten, Karten, Ergebnis, Bildrahmen und Bändern; 2px an Buttons, Chips und Feldern.
- **Harter Schatten:** `pop-offset` (5px) nach rechts unten in `contour`, ohne Weichzeichnung; 3px an Buttons. Beim Hover großer Karten 8px und ein leichtes Anheben; beim Drücken eines Buttons sinkt er in den Schatten. Weiche Schatten gibt es nicht.
- **Rasterpunkte:** Bänder tragen ein Punktraster (11px), das zur Textseite hin ausblendet, damit Text auf glatter Fläche steht.
- **Strahlen:** nur hinter dem Titelbild der Startseite.
- Kleine Schieflagen (≈ 1°) sind erlaubt für Bild- und Teaserrahmen, nie für Text oder Bedienelemente.

### Dunkler Modus

Gelb bleibt gleich. Rot und Blau werden heller (`red` #ff6b6e, `blue` #7eb0ff), auf ihren Flächen steht dunkle Schrift (`on-red`, `on-blue`). `contour` ist hell, damit Konturen und Schatten auf dunklem Grund sichtbar bleiben.

## Schrift

- **Boogaloo** (`--font-display`) nur für Überschriften ab 24px: `display-xl`, `display` (H1, Claim), `display-m` (H2), `display-s` (Kartentitel). Nur eine Strichstärke; nie fett, kursiv oder in Versalien.
- **Inter** (`--font-sans`) für alles andere: `title`, `lead`, `sentence`, `body`, `body-s`, `label` (Versalien, 0.06em).
- Mobil (unter `breakpoint-mobile`): `display-xl` 44px, `display` 36px, `display-m` 28px, `lead` 16px.
- Beide Schriften werden von der Website selbst ausgeliefert (`fonts/`), ohne Verbindung zu Google.

## Form und Abstand

- Ecken: `radius-m` für Buttons, Felder, Auswahlkarten; `radius-l` für Spalten, Karten, Kettenglieder; `radius-xl` für große Flächen; `radius-pill` für Chips und Badges.
- Abstände in Schritten von `space-1` bis `space-16`. Seitenrand `space-10`, mobil `space-4`. Inhalt höchstens `content-max` breit.
- Bedienelemente sind auf Touch-Geräten mindestens `touch-min` (44px) hoch. Mit Maus dürfen dichte Listen (Chips, Auswahlkarten, Suchfeld, Info-Icon) auf 36px schrumpfen.

## Sprache

- Du-Ansprache, kurze Sätze, aktive Verben. Lieber Etiketten als Erklärsätze.
- Fachbegriffe aus dem Management (KPI, Conversion Rate, Cost per Ticket) bleiben englisch; erklärt wird auf Deutsch, im Tooltip am Info-Icon.
- Buttons nennen das Ziel: „Zum Ergebnis“, „Als Satz kopieren“. Bestätigung im selben Wort: „Kopiert“.
- Keine Emoji.

## Icons

- **KPI-Typen:** Material Symbols (Google, outlined, Gewicht 400) als eingebettetes SVG: `trending_up` = umsatzsteigernd, `savings` = kostensenkend, beide zusammen = beides. In `blue`, dekorativ (`aria-hidden`); die Bedeutung steht in einer Legende und für Screenreader als Text.
- **Info:** Material Symbol `info` hinter jeder KPI, öffnet einen blauen Tooltip mit einer kurzen Erklärung (Hover, Fokus, Antippen; Escape schließt).
- Sonst lineare 24px-Icons mit 2px Strich und runden Enden (Pfeil, Häkchen, Suche, Kopieren), in `currentColor`.

## Logo und Bilder

- Das Zeichen aus `assets/Logos` zeigt die Kette: gelber Kreis, gelber Kreis, blauer Kreis, verbunden durch rote Stege. Daneben steht der Name „ROI of UX“ in Inter 700. Auf dunklem Grund die Variante `-dark`.
- Das Titelbild des Vortrags (Pop-Art-Illustration) steht prominent auf der Startseite: im Comic-Rahmen (`contour-width`, harter Schatten 10px), auf gelbem Band mit Strahlen.
