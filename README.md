# ROI of UX – Designsystem

Designsystem „ROI of UX“ mit zwei Stilen und zwei Farbmodi, umgeschaltet nur über CSS-Variablen:

| Achse | Attribut | Werte |
| --- | --- | --- |
| Stil | `data-style` | `ux` – Pop-Art für UX-Designerinnen und -Designer (Original, unverändert) · `business` – ruhig und seriös für Management und Fachbereiche |
| Farbmodus | `data-theme` | `light` · `dark` |

Alle vier Kombinationen sind gleichwertig und geprüft (Kontraste, axe-core, Screenshots).
Dieselben React-Komponenten und derselbe Code laufen in beiden Stilen; nur die Token-Werte ändern sich.

## Was wo liegt

| Ordner | Inhalt |
| --- | --- |
| `tokens/` | Quelle der Wahrheit im DTCG-Format: `primitives.json` (Rohwerte) und `semantic.json` (Rollen mit Werten je Stil und Farbmodus) |
| `scripts/build-tokens.mjs` | Baut `dist/tokens.css`, `dist/tokens.json`, `dist/figma-variables.json`, `dist/contrast.json` und prüft alle Kontrastpaare |
| `components/` | React-Komponenten (`roi-of-ux.js`, `roi-of-ux.css`, `index.d.ts`), je Komponente `README.md` und `preview.html` |
| `site/` | Vite-Website: Doku-Seiten, Beispielseiten, Wirkungshebel-Finder |
| `tests/` | Playwright-Tests (Screenshots, axe, Regression, Umschalter, Finder, business ohne Pop-Art, Lint) |
| `docs/entscheidungen.md` | Designentscheidungen mit Begründung |
| `source/` | Ausgangsdateien, unverändert (Referenz für die Regression) |

## Start

```bash
npm ci
npm run dev        # Tokens bauen, Vite-Server starten
npm run build      # Tokens + Website nach dist/site/
npm test           # lint:tokens, build, alle Playwright-Tests
```

Für die Tests braucht Playwright einmalig Chromium: `npx playwright install chromium`.
Die Screenshots aller Seiten (11 Seiten × 4 Kombinationen × Desktop 1440 px und Mobil 390 px) landen in `screenshots/`.

## Stil wechseln

Auf der Website: Umschalter oben auf jeder Seite (Stil: UX/Business, Farbmodus: Hell/Dunkel). Der Zustand steht in der URL und bleibt beim Seitenwechsel erhalten:

```
index.html?style=business&theme=dark
```

In eigenem Code genügen zwei Attribute und die Tokens:

```html
<html data-style="business" data-theme="dark">
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="components/fonts.css">
<link rel="stylesheet" href="components/roi-of-ux.css">
```

Ohne Attribute gilt `ux` hell. Ein Teilbaum kann einen anderen Stil tragen; er braucht dann **beide** Attribute (`data-style` und `data-theme`), sonst erbt er Farben aus dem falschen Block.

## Einen neuen Stil ergänzen

1. In `tokens/semantic.json` bei jedem Token unter `$extensions["com.roi-of-ux"].modes` einen neuen Schlüssel ergänzen, z. B. `"print"`. Farben brauchen `light` und `dark`, Stil-Tokens (Schrift, Radien, Schatten, Effekte) einen Wert.
2. Fehlende Rohwerte in `tokens/primitives.json` anlegen und per Alias (`{palette.gray.700}`) verwenden.
3. Den Stil in `scripts/build-tokens.mjs` in der Liste `STYLES` eintragen; der Build erzeugt dann `[data-style="print"]` und `[data-style="print"][data-theme="…"]`.
4. `npm run tokens` – der Build bricht ab, wenn ein Kontrastpaar die Grenze verfehlt (Text ≥ 4,5:1, Bedienelemente und Rahmen ≥ 3:1).
5. Den Stil im Umschalter (`site/src/switcher.js`) und in `tests/helpers.js` (`COMBOS`) ergänzen, `npm test` laufen lassen, Screenshots ansehen.

Komponenten und Seiten bleiben unverändert – sie lesen nur Variablen.

## Tokens in Figma übernehmen

`npm run tokens` erzeugt `dist/figma-variables.json` mit drei Sammlungen:

| Sammlung | Modi | Inhalt |
| --- | --- | --- |
| Primitive | Wert | Rohfarben, Schriften, Maße |
| Stil | ux, business | alles, was vom Stil abhängt; Farben als `color/<rolle>/light` und `color/<rolle>/dark` |
| Farbmodus | light, dark | `color/<rolle>` als Alias auf die Stil-Variable des passenden Farbmodus |

So ergibt jede Kombination aus Stil-Modus und Farbmodus-Modus in Figma denselben Wert wie im Code.
Import: mit einem Plugin für Variablen-Import (JSON) die Datei laden, oder die DTCG-Dateien aus `tokens/` direkt mit einem DTCG-fähigen Plugin (z. B. Tokens Studio) einlesen. Danach in Figma einem Rahmen die Modi „Stil“ und „Farbmodus“ zuweisen.

## Regeln in Kürze

- Farbe nach Funktion: Rot (`red`) heißt Interaktion, Gelb (`yellow`) Hervorhebung, Blau (`blue`) Wissen. Im Stil business bleiben die Rollen, nur die Werte wechseln (Petrol, gedämpftes Gold, kühles Blau-Grau).
- Keine festen Farb- oder Pixelwerte in Komponenten und Seiten – nur Tokens. `npm run lint:tokens` prüft das.
- Stil ux bleibt pixelgleich zum Original (Regressionstest ≤ 1 % Abweichung).

Details und Begründungen: [`docs/entscheidungen.md`](docs/entscheidungen.md). Regeln für Sitzungen mit Claude Code: [`CLAUDE.md`](CLAUDE.md).

## Veröffentlichung

`.github/workflows/ci.yml` führt bei jedem Push `npm test` aus. Auf `main` wird bei Erfolg `dist/site/` auf GitHub Pages veröffentlicht (in den Repo-Einstellungen unter „Pages“ als Quelle „GitHub Actions“ wählen).
