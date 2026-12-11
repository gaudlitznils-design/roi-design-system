# Auftrag: Designsystem „ROI of UX“ mit zwei Stilen (UX und Business)

## Ausgangslage

Im Ordner `source/` liegt alles, was es schon gibt:

- `source/design-system/`: das bestehende Designsystem „ROI of UX“ im Pop-Art-Stil.
  - `tokens.json`: Farben (mit Hell und Dunkel), Schriften, Abstände, Radien, Größen.
  - `README.md`: Regeln für Farbe, Pop-Art, Schrift, Form und Sprache. Diese Regeln gelten weiter.
  - `components/bundle.css`, `bundle.js`, `index.d.ts`: React-18-Komponenten unter dem Namensraum `RoiOfUx` (Button, TextLink, Chip, SelectCard, Badge, KpiIcons, InfoTip, Chain, Notice, TopicCard, Band, Cover). Jede hat `README.md` und `preview.html`.
  - `fonts/`: Boogaloo und Inter als woff2, selbst gehostet.
- `source/wirkungshebel-finder/index.html`: der fertige Wirkungshebel-Finder als einzelne HTML-Datei (ca. 2 MB, enthält ein eingebettetes Bild). Er nutzt schon dieselben CSS-Variablen (`--surface`, `--ink`, `--red`, `--yellow`, `--blue`, `--line-c`, `--pop-c`, `--contour-width`, `--pop-offset`, `--space-*`, `--radius-*`, `--fs-*`) und schaltet Hell/Dunkel über `data-theme`.

`source/` bleibt unverändert als Referenz. Gearbeitet wird in neuen Ordnern.

## Ziel

Ein Designsystem mit **zwei Stilen**, die nur über Variablen umgeschaltet werden:

- **`ux`**: der heutige Pop-Art-Stil für UX-Designerinnen und -Designer. Er muss nach dem Umbau **pixelgleich** zum heutigen Stand aussehen.
- **`business`**: ein ruhiger, seriöser Stil für Business-Stakeholder (Management, Fachbereiche).

Zwei Achsen, unabhängig voneinander:

- `data-style="ux" | "business"` (Stil)
- `data-theme="light" | "dark"` (Farbmodus)

Damit gibt es vier Kombinationen. Alle vier müssen funktionieren.

**Bilder sind ausgeklammert.** Nur, was sich über Variablen steuern lässt. Wo ein Bild steht (z. B. Cover, Titelbild im Finder), bleibt es im Stil `ux` sichtbar und wird im Stil `business` über eine Variable ausgeblendet (`--show-illustration: none | block` o. ä.). Kein Bildtausch.

## Architektur

1. **Token-Quelle im DTCG-Format** (W3C Design Tokens, `$value`, `$type`) unter `tokens/`:
   - `primitives.json`: rohe Werte (Farbpaletten, Schriftfamilien, Zahlen).
   - `semantic.json`: die Rollen aus dem heutigen `tokens.json` (`surface`, `ink`, `red`/Interaktion, `yellow`/Hervorhebung, `blue`/Wissen, `ok`, `caution`, `contour`, `focus-ring` …) mit Werten je Stil × Modus.
   - Struktur so, dass Figma-Variablen später 1:1 daraus entstehen: eine Sammlung „Stil“ mit den Modi `ux` und `business`, eine Sammlung „Farbmodus“ mit `light` und `dark`.
2. **Build** mit Style Dictionary (oder einem kleinen eigenen Node-Skript) erzeugt `dist/tokens.css` mit Selektoren wie `[data-style="business"][data-theme="dark"] { … }`.
3. **Keine festen Werte in Komponenten.** Die heutige `bundle.css` hat noch feste Werte, die neue Tokens brauchen, unter anderem:
   - harte Schatten `3px 3px 0`, `4px 4px 0`, `1px 1px 0` → `--shadow-*`-Tokens (im Stil `business` weiche, dezente Schatten oder keine)
   - Rahmenstärken `2px` → `--border-width-control`
   - Hover-Anheben `translate(-1px,-1px)` / `translate(-3px,-3px)` → `--hover-lift`
   - Rasterpunkte der Bänder (`radial-gradient …`) → `--pattern-opacity` oder `--band-pattern: none`
   - feste Schriftgrößen (15px, 26px, 40px …) → `--fs-*`-Tokens, wie sie der Finder schon nutzt
   - Tooltip-Rahmen in `--on-yellow` → semantischer Token
   - Boogaloo nur über `--font-display`; im Stil `business` zeigt `--font-display` auf Inter (Gewicht über `--fw-display`)
4. Fehlende Tokens nach demselben Muster ergänzen und in der Doku erklären.

## Stil `business`: Richtung

- Gleiche Rollen wie im Stil `ux`: Interaktion, Hervorhebung, Wissen, Status. Nur die Werte ändern sich.
- Ruhig, sachlich, hochwertig: zurückhaltende Palette (z. B. dunkles Navy oder Petrol für Interaktion, gedämpftes Gold oder warmes Grau für Hervorhebung, kühles Blau-Grau für Wissen), viel Weiß.
- Keine Comic-Kontur (`--contour-width: 1px` in `line`), kein harter Schatten, keine Rasterpunkte, kein Anheben beim Hover, kleinere Radien.
- Überschriften in Inter 600/700 statt Boogaloo, etwas engere Laufweite.
- Bänder: helle, ruhige Fläche statt vollem Gelb/Blau.
- Kontraste wie im Stil `ux`: Text ≥ 4,5:1, Bedienelemente und Rahmen ≥ 3:1, in Hell und Dunkel.
- Schlage die Palette vor, begründe sie kurz in der Doku und setze sie um.

## Was im Browser zu sehen sein soll

Eine statische Website (Vite, ohne Backend), lokal mit `npm run dev`, gebaut mit `npm run build`, später auf GitHub Pages veröffentlichbar.

- **Umschalter oben** auf jeder Seite: Stil (UX / Business) und Farbmodus (Hell / Dunkel). Die Wahl bleibt beim Seitenwechsel erhalten (URL-Parameter `?style=business&theme=dark`, damit sich jede Kombination verlinken lässt).
- **Designsystem-Dokumentation**, wie sie ein gutes Designsystem hat:
  - Startseite mit Überblick und Prinzipien
  - Farben: alle semantischen Tokens als Kacheln mit Name, Wert, Verwendung und Kontrastwerten
  - Typografie: alle Schriftstile mit Beispiel und Werten
  - Abstände, Radien, Schatten, Konturen als Visualisierung
  - Komponenten: jede Komponente mit allen Varianten und Zuständen (Hover, Fokus, gewählt, deaktiviert), Codebeispiel und Regeln aus dem README
  - Seite „Stile im Vergleich“: dieselben Bausteine nebeneinander in `ux` und `business`
  - Token-Tabelle zum Kopieren (CSS-Variablen und Werte je Stil × Modus)
- **Beispielseiten**, die man in allen vier Kombinationen anschauen kann:
  1. Landingpage zum Vortrag „ROI of UX“ (Hero mit Band, Themenkarten, Teaser, Fußzeile)
  2. KPI-Übersicht: Karten mit Kennzahlen, Badges, Notice, Kette
  3. Formular- und Auswahlseite: Chips, SelectCards, Buttons, InfoTips
  4. **Der Wirkungshebel-Finder**: aus `source/wirkungshebel-finder/index.html` übernommen, auf die neuen Tokens umgestellt und mit beiden Stilen bedienbar. Funktion und Texte bleiben gleich.

## Qualität und Tests (Claude prüft selbst)

Richte Playwright ein und schreibe Tests, die du selbst ausführst:

1. **Screenshots**: jede Seite in allen vier Kombinationen (`ux`/`business` × `light`/`dark`), Desktop (1440px) und Mobil (390px), abgelegt unter `screenshots/`. Schau dir die Screenshots selbst an und behebe, was falsch aussieht (überlappende Elemente, unlesbarer Text, abgeschnittene Inhalte, Reste von Pop-Art im Stil `business`).
2. **Barrierefreiheit**: axe-core auf jeder Seite in allen vier Kombinationen, keine Verstöße der Stufen „serious“ oder „critical“, insbesondere keine Kontrastfehler.
3. **Regression Stil `ux`**: der Stil `ux` sieht aus wie das Original. Vergleiche die Komponenten-Vorschauen aus `source/` mit den neuen im Stil `ux` per Screenshot-Vergleich (Toleranz ≤ 1 % abweichende Pixel).
4. **Token-Lint**: ein Skript `npm run lint:tokens` schlägt fehl, wenn in Komponenten- oder Seiten-CSS feste Farbwerte (`#…`, `rgb(…)`) oder feste px-Werte für Schatten, Rahmen, Radien oder Schriftgrößen stehen. Erlaubt sind sie nur in `tokens/`.
5. **Umschalter**: ein Test prüft, dass sich `data-style` und `data-theme` am `<html>` ändern und die berechnete Farbe eines Buttons dabei wechselt.
6. **Finder**: ein Test klickt einen kompletten Durchlauf im Wirkungshebel-Finder in beiden Stilen und prüft, dass das Ergebnis erscheint.
7. `npm run build` läuft ohne Fehler.

Alles läuft über einen Befehl: `npm test`.

## Repo und Doku

- `README.md` im Repo: Was das ist, wie man startet, wie man einen Stil wechselt, wie man einen neuen Stil ergänzt, wie man die Tokens in Figma übernimmt.
- `CLAUDE.md` mit den wichtigsten Regeln (Tokens statt fester Werte, Rollen der Farben, Tests vor jedem Commit), damit spätere Sitzungen sie kennen.
- GitHub-Actions-Workflow: `npm test` bei jedem Push, bei Erfolg auf `main` Deployment auf GitHub Pages.
- Kleine, sinnvolle Commits mit deutschen Commit-Nachrichten. Push auf `main`.

## Vorgehen

1. Lies zuerst `source/` komplett, besonders `README.md`, `tokens.json`, `bundle.css` und die CSS-Variablen im Finder. Fasse in 5 Zeilen zusammen, was du vorfindest.
2. Lege einen Plan als Aufgabenliste an.
3. Baue in dieser Reihenfolge: Tokens und Build → Komponenten auf Tokens umstellen → Stil `ux` gegen Original prüfen → Stil `business` → Doku-Seiten → Beispielseiten → Finder → Tests grün → README, CLAUDE.md, Workflow.
4. Wenn eine Designentscheidung offen ist, entscheide selbst im Sinne der Regeln oben und notiere sie in `docs/entscheidungen.md`.
