# Regeln für dieses Repo

Designsystem „ROI of UX“: zwei Stile (`data-style="ux"|"business"`) × zwei Farbmodi (`data-theme="light"|"dark"`). Alles läuft über Tokens.

## Tokens statt fester Werte

- Quelle sind `tokens/primitives.json` und `tokens/semantic.json` (DTCG). `dist/tokens.css` wird gebaut (`npm run tokens`), nie von Hand bearbeitet.
- In `components/` und `site/` keine Farbwerte (`#…`, `rgb()`, `hsl()` …) und keine Pixelwerte in Schatten, Rahmen, Radien, Outline oder Schriftgröße. Immer `var(--…)`. `npm run lint:tokens` muss ohne Fund bleiben.
- Schatten-Tokens enthalten nur die Geometrie (`3px 3px 0`); die Farbe kommt aus dem Kontext: `box-shadow: var(--shadow-control) var(--pop-c)`.
- Kontextvariablen: `--line-c` (Kontur), `--ctl-c` (Rahmen von Bedienelementen), `--pop-c` (Schattenfarbe), `--focus-c` (Fokusring). Bänder und gelbe Flächen setzen sie neu.
- Neuer Wert gebraucht? Erst Token in `tokens/` anlegen (mit `$description`, Werten für beide Stile und, bei Farben, beide Farbmodi), dann verwenden.

## Rollen der Farben

- `red` = Interaktion: Haupt-Button, Link, Fokus. Höchstens ein gefüllter Haupt-Button pro Ansicht. Nie für Auswahl, Fehler oder Dekoration. business: Petrol.
- `yellow` = Hervorhebung: Ergebnis, eingesetzte Bausteine, „Bald“. Nur als Fläche mit `on-yellow` darauf, nie als Textfarbe. business: gedämpftes Gold.
- `blue` = Wissen: Tooltips, KPI-Icons, Erklärungen. Keine Links, keine Buttons. business: kühles Blau-Grau.
- Auswahl bleibt neutral (`ink`/`on-ink`). Status (`ok`, `caution`) immer mit Wort.
- Kontraste: Text ≥ 4,5:1, Bedienelemente, Rahmen und Fokus ≥ 3:1 – in allen vier Kombinationen. Der Token-Build prüft das und bricht sonst ab.

## Stile

- `ux` muss pixelgleich zum Original in `source/` bleiben (Regressionstest ≤ 1 %). `source/` nie ändern.
- `business`: keine Comic-Kontur, keine harten Schatten, keine Rasterpunkte oder Strahlen, kein Anheben beim Hover, keine Schieflagen, keine Illustrationen, Überschriften in Inter. `tests/business.spec.js` prüft das.
- Der Finder (`site/finder/app.js`) ist das unveränderte Bundle; Anpassungen nur in `finder.css` und `main.js`, Funktion und Texte bleiben gleich.

## Vor jedem Commit

```bash
npm test   # lint:tokens + build + alle Playwright-Tests
```

Nur committen, wenn alles grün ist. Nach optischen Änderungen die Screenshots in `screenshots/` ansehen.
Commits klein und auf Deutsch. Designentscheidungen in `docs/entscheidungen.md` festhalten.
