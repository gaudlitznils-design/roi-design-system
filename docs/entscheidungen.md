# Designentscheidungen

Offene Fragen aus dem Auftrag und wie sie entschieden wurden. Neueste Entscheidungen unten anhängen.

## Tokens und Build

**Eigenes Build-Skript statt Style Dictionary.** `scripts/build-tokens.mjs` hat keine Abhängigkeiten und kennt genau das Modell dieses Systems: zwei Achsen (Stil × Farbmodus), Aliase als `var(--…)`, Kontrastprüfung im Build. Style Dictionary hätte für die zweite Achse eigene Transformationen gebraucht und mehr Konfiguration als Nutzen gebracht.

**Modi in `$extensions["com.roi-of-ux"].modes`.** DTCG kennt keine Modi. Der Standardwert in `$value` ist immer ux hell (das Original); die Erweiterung trägt die übrigen Werte. Werkzeuge, die die Erweiterung nicht kennen, sehen so trotzdem ein gültiges System.

**Zusammengesetzte Werte mit `$type` „shadow“ bzw. „string“.** Schatten, Raster, Strahlen und Spaltenaufteilungen sind CSS-Strings. Sie werden als String gespeichert, damit der Build sie unverändert ausgibt; für Figma werden sie als Text-Variablen exportiert.

**Kontrastprüfung im Build.** 160 Paare (Text ≥ 4,5:1, Bedienelemente, Rahmen und Fokus ≥ 3:1) in allen vier Kombinationen. Schlägt eines fehl, bricht `npm run tokens` ab. So kann kein Wert ins System, der die Regeln verletzt.

**Figma-Modell mit zwei Sammlungen.** Figma kennt pro Sammlung nur eine Achse. Die Sammlung „Stil“ trägt je Farbrolle zwei Variablen (`color/red/light`, `color/red/dark`); die Sammlung „Farbmodus“ verweist mit `color/red` auf die passende. Jede Kombination der beiden Modi ergibt so denselben Wert wie im Code.

## Komponenten

**Schatten-Tokens nur Geometrie, Farbe aus dem Kontext.** Im Original ist der harte Schatten auf Bändern nicht schwarz, sondern in der Schriftfarbe des Bandes. Ein Schatten-Token mit fester Farbe hätte dafür pro Band eigene Tokens gebraucht. Jetzt: `box-shadow: var(--shadow-control) var(--pop-c)`; Bänder setzen `--pop-c`. In business ist die Geometrie `0 0 0` bzw. ein weicher Schatten.

**Kontextvariablen `--line-c`, `--ctl-c`, `--pop-c`, `--focus-c`.** Sie werden auf `:root`, `[data-theme]` und `[data-style]` aus den Tokens neu aufgelöst. Ein Teilbaum mit eigenem Stil (Seite „Stile im Vergleich“) bekommt so die richtigen Farben, ohne dass Komponenten davon wissen.

**`--button-primary-border: initial` im Stil ux.** Im Original nimmt der Rand des Haupt-Buttons die Konturfarbe des Kontexts an (auf Bändern die Schriftfarbe). `initial` macht den Token „nicht gesetzt“, die Komponente fällt mit `var(--button-primary-border, var(--ctl-c))` auf den Kontext zurück. In business ist der Rand die Füllfarbe selbst.

**Teilbäume brauchen beide Attribute.** Ein Teilbaum mit nur `data-style` würde den Farbblock von `:root` erben. Darum tragen Teilbäume `data-style` und `data-theme`; `data-theme-follow` übernimmt beim Umschalten den Farbmodus der Seite.

**Erzwingbare Zustände (`.is-hover`, `.is-active`, `.is-focus`).** Damit die Komponentenseite Hover, Gedrückt und Fokus ohne Maus zeigt und die Screenshots sie enthalten. Sie stehen zusätzlich zu den echten Pseudoklassen und ändern ux nicht.

**Cover als eigene Komponente.** Das Titelbild aus Blöcken und der Kette des Logos war im Original nur Markup. Als `Cover` ist es wiederverwendbar; die Illustration folgt `--show-illustration`.

## Stil business

**Palette.** Rollen bleiben, Werte wechseln:

| Rolle | hell | dunkel | Begründung |
| --- | --- | --- | --- |
| Interaktion (`red`) | Petrol `#0b5c6e` | `#6cc0cf` | seriös, klar als Bedienfarbe erkennbar, nicht alarmierend wie Rot |
| Hervorhebung (`yellow`) | Gold `#e6d29e` | `#d6bb76` | warm, aber gedämpft; bleibt als Fläche mit dunkler Schrift lesbar |
| Wissen (`blue`) | Blau-Grau `#3d5a75` | `#9db6cd` | kühl und sachlich, deutlich von Petrol getrennt |
| Text (`ink`) | Navy `#152232` | `#e6ebf0` | weicher als Schwarz, passt zu Petrol |

**Bänder hell und ruhig.** Gelbe und blaue Bänder werden in business zu den `-soft`-Flächen (`#faf5e7`, `#edf2f7`) mit dunkler Schrift. Volle Gold- oder Blauflächen wirkten wie Werbung, nicht wie ein Bericht.

**Kontur 1 px in `line`, kleinere Radien.** Konturen trennen nur noch; Radien halbiert (Buttons 6 px statt 12 px). Bedienelemente haben Rahmen in `line-strong` (≥ 3:1), damit sie trotz ruhiger Optik erkennbar bleiben.

**Überschriften Inter 600/700, Laufweite −0,02 em.** Boogaloo ist der Kern des Pop-Art-Looks. Inter mit etwas engerer Laufweite wirkt kompakt und hält die Hierarchie; Größen sind etwas kleiner als in ux, weil Inter breiter läuft.

**Bilder per Variable aus.** `--show-illustration: none` blendet Cover, Titelbild der Landingpage und das Pop-Art-Bild im Finder aus. Das Layout wechselt über `--layout-hero-columns` auf eine Spalte, damit keine Lücke bleibt.

**Dunkles Gold-soft `#24211a`.** Der erste Wert war bräunlich und wirkte schmutzig; der neue liegt näher am Navy der Fläche.

## Finder

**Bundle unverändert, CSS reduziert.** Das gebaute Finder-Bundle (`site/finder/app.js`) bleibt Byte für Byte gleich, damit Funktion und Texte identisch sind. `finder.css` enthält nur die Regeln, die der Finder tatsächlich nutzt, umgestellt auf Tokens.

**`--pop-root-c`.** Der Finder nutzt `--pop` sowohl auf der Seite als auch auf Bändern; im Original ist der Wert auf Seitenebene anders als auf gelben Flächen. Eine eigene Kontextvariable bildet das nach, ohne das Bundle zu ändern.

**Hell/Dunkel synchron.** Der Finder hat einen eigenen Knopf für den Farbmodus. `main.js` hält ihn mit dem Umschalter oben synchron (in beide Richtungen) und schreibt den Zustand in die URL.

**Sprachknöpfe mit sichtbarem Text im Namen.** Die Knöpfe zeigen „DE“/„EN“, hießen für Screenreader aber „Deutsch“/„English“ (axe: label-content-name-mismatch, WCAG 2.5.3). `main.js` ergänzt den sichtbaren Text im Namen („DE – Deutsch“); Optik und Texte bleiben gleich.

## Website

**Tabellen als fokussierbare Regionen.** Breite Tabellen scrollen waagerecht; damit das auch per Tastatur geht, sind die Container `tabindex="0"` mit `role="region"` und Namen.

**Mobile Navigation waagerecht scrollbar.** Zwei Gruppen mit elf Einträgen passen nicht auf 390 px. Die Zeilen scrollen, der aktive Eintrag wird beim Laden in die Mitte geholt.
