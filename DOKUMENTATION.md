# Dokumentation – TNotes Webshop

Hier halte ich fest, welche Schritte beim Aufbau des Grundgerüsts (Aufgabe 1 – Barrierefreiheit) sowie bei der Umsetzung von **Aufgabe 2 – Urheberrecht** durchgeführt wurden, welche technischen und rechtlichen Entscheidungen getroffen wurden und wie die restlichen Aufgaben eingebaut werden.

> **Hinweis:** Die rechtlichen Texte der noch offenen Aufgaben (Barrierefreiheitserklärung, Lizenz, Datenschutz, Impressum, Marken) sind weiterhin als Gliederung mit gestrichelten Platzhalter-Boxen (`.placeholder`) vorbereitet. **Aufgabe 2 (Urheberrecht)** ist vollständig umgesetzt – inklusive aller Medienarten auf `index.html`, lokal gehosteter Schriftarten und der ausformulierten Urheberrechts- und Lizenzdokumentation auf `medien.html`.

---

## 1. Ausgangslage und Analyse

**Gelesene Unterlagen:** `Spec.md` (Aufgaben 1–6) und `Unternehmen.md` (Firmendaten).

| Punkt | Wert aus `Unternehmen.md` | Wo es im Gerüst vorkommt |
|---|---|---|
| Name / Rechtsform | TNotes GmbH | `js/site-config.js`, Footer, `medien.html` |
| Produkt | Markdown-Editor mit Git-Anbindung | Startseite (Hero, Funktionen, Einblick & Medien) |
| Zielgruppe | Entwickler:innen, Ingenieur:innen, Studierende, techn. Redakteur:innen | Startseite, Abschnitt „Für wen ist TNotes?“ |
| Geschäftsmodell | Freemium, Unternehmen zahlen | Preise: Free / Pro / Business (kommerzieller Webshop!) |
| Verarbeitete Daten | Name, E-Mail, Rechnungsdaten, IP, Geräte-ID, Absturzberichte | Gliederung von `datenschutz.html`, Kontaktformular |
| Standort / Team | Wien, 9 Mitarbeitende | Footer, Gliederung von `about.html`, österreichisches UrhG (öUrhG) |

**Was ich daraus abgeleitet habe:**
- Laut Spec ist kein Backend nötig, deshalb ist das eine **statische Website** aus HTML, CSS und Vanilla-JavaScript. Es gibt keinen Build-Schritt und keine externen Laufzeit-Abhängigkeiten. Die Seite lässt sich direkt per Doppelklick auf `index.html` oder über einen lokalen HTTP-Server öffnen.
- Schwerpunkt von Aufgabe 1 ist **WCAG 2.2 AA**. Barrierefreiheit steckt deshalb schon in der Grundstruktur (Tokens, Komponenten, Layout) und gilt genauso für alle neu integrierten Medien aus Aufgabe 2.
- Da TNotes GmbH ein **kommerzielles Unternehmen mit Sitz in Wien** ist, müssen für Aufgabe 2 alle eingebundenen Drittmedien ausdrücklich die **kommerzielle Nutzung** erlauben (keine `CC BY-NC`-Lizenzen!) und die einschlägigen Bestimmungen des österreichischen Urheberrechtsgesetzes (**öUrhG**) erfüllen.

---

## 2. Projektstruktur

```
DIR_Aufgabe1/
├── index.html               Startseite: Hero, Funktionen, Einblick & Medien, Zielgruppen, Preise (Shop-Mock)
├── barrierefreiheit.html    Aufgabe 1 – Gliederung der Barrierefreiheitserklärung
├── medien.html              Aufgabe 2 – Vollständige Urheberrechts-, Quellen- und Lizenzdokumentation
├── about.html               Aufgabe 3 – Team, 3 Markenformen, Nizza-Klassen-Tabelle (Platzhalter)
├── lizenz.html              Aufgabe 4 – Gliederung Lizenzbedingungen (Platzhalter)
├── datenschutz.html         Aufgabe 5 – Gliederung nach den Datenarten aus Unternehmen.md (Platzhalter)
├── kontakt.html             Aufgabe 6 – barrierefreies Kontaktformular (Mock)
├── impressum.html           Aufgabe 6 – Platzhalter Impressum
├── _template.html           Vorlage für neue Seiten
├── css/
│   ├── main.css             bindet alle Teile ein (nur diese Datei wird verlinkt)
│   ├── tokens.css           Design-Tokens: Farben, Schriften (Inter & JetBrains Mono), Abstände
│   ├── fonts.css            @font-face-Einbindung der lokal gehosteten SIL-OFL-Webfonts
│   ├── base.css             Reset, Typografie, Fokus, Skip-Link, Utilities
│   ├── layout.css           Container, Header, Navigation, Footer
│   └── components.css       Buttons, Karten, Preise, Formulare, Alerts, Tabellen, Medien-Komponenten
├── js/
│   ├── site-config.js       Navigation und Firmendaten (EINE Stelle für alle Seiten)
│   ├── layout.js            baut Header und Footer aus site-config.js
│   ├── form.js              barrierefreie Formularvalidierung (Mock)
│   ├── shop.js              „In den Warenkorb“-Mock mit Statusmeldung
│   └── media.js             Pause-/Fortsetzen-Steuerung für die CSS-Animation (WCAG 2.2.2)
├── assets/
│   ├── img/
│   │   ├── logo.svg                    TNotes Logo / Favicon (Eigenwerk, Platzhalter bis Aufgabe 3)
│   │   ├── workspace-code.jpg          Foto: Laptop mit Code-Editor (Wikimedia Commons, CC0 1.0)
│   │   ├── workflow-diagram.svg        Docs-as-Code Workflow-Diagramm (Eigenwerk TNotes GmbH)
│   │   ├── markdown-mark.svg           Markdown-Symbol (Dustin Curtis, Wikimedia Commons, CC0 1.0)
│   │   └── git-icon.svg                Git-Icon (Jason Long, Wikimedia Commons, CC BY 3.0)
│   ├── video/
│   │   ├── split-editor-demo.webm      Split-Screen-Editor-Demo, 1280×720, 37 s (JiyuSoftware, CC BY-SA 4.0)
│   │   ├── split-editor-demo-poster.jpg Vorschaubild zum Video (JiyuSoftware, CC BY-SA 4.0)
│   │   └── split-editor-demo-de.vtt    Deutsche WebVTT-Untertitel (Eigenwerk TNotes GmbH)
│   ├── audio/
│   │   ├── success-click.wav           UI-Bestätigungston, 0,4 s (Versatile Virtuoso, CC BY-SA 4.0)
│   │   └── demo-background-loop.mp3    Instrumental-Loop, 36 s (Kevin MacLeod, CC BY 3.0)
│   └── fonts/
│       ├── inter-latin-*.woff2         Webfont Inter 400–800 (latin & latin-ext, SIL OFL 1.1)
│       ├── Inter-OFL.txt               Vollständiger Lizenztext für Inter
│       ├── jetbrains-mono-latin-*.woff2 Webfont JetBrains Mono 400 & 700 (latin & latin-ext, SIL OFL 1.1)
│       └── JetBrainsMono-OFL.txt       Vollständiger Lizenztext für JetBrains Mono
└── tools/
    └── contrast-check.py    prüft alle Farbpaare gegen WCAG AA
```

---

## 3. Arbeitsschritte – Aufgabe 1 (Grundgerüst & Barrierefreiheit)

### Schritt 1 – Technologie gewählt
Reines HTML/CSS/JS, weil:
- das ohne Build-Tools und Server läuft (auch über `file://`),
- WAVE und axe DevTools direkt auf den Seiten arbeiten können,
- die Abgabe so leicht nachvollziehbar ist.

### Schritt 2 – Farbschema und Design-Tokens festgelegt (`css/tokens.css`)
- Alle Farben, Schriftgrößen und Abstände sind CSS-Variablen. Das sorgt für ein **einheitliches Design**, das die Spec verlangt („Farbschema, Typografie, Layout“).
- Die Farbpalette basiert auf Indigo (`#4338ca`) als Primärfarbe und Teal (`#0f766e`) als Akzent, dazu neutrale Grautöne.
- **Jede Text-/Hintergrund-Kombination wurde rechnerisch geprüft** (`tools/contrast-check.py`).
- Schriftgrößen sind in `rem` angegeben, Überschriften skalieren mit `clamp()`. Bei Browser-Zoom wächst alles mit.

### Schritt 3 – Basis-CSS und Barrierefreiheits-Grundlagen (`css/base.css`)
- Gut sichtbarer **Fokusring** (3 px, Kontrast 7.9:1) über `:focus-visible`
- **Skip-Link** „Zum Inhalt springen“ als erstes fokussierbares Element
- `scroll-padding-top`, damit Anker- und Fokusziele nicht unter dem Sticky-Header verschwinden
- `prefers-reduced-motion` schaltet Animationen und Smooth-Scrolling ab
- `forced-colors` unterstützt den Windows-Kontrastmodus
- Links im Text sind immer unterstrichen, man erkennt sie also nicht nur an der Farbe

### Schritt 4 – Zentrale Navigation (`js/site-config.js` + `js/layout.js`)
- Header und Footer stehen **nur einmal** in der Konfiguration. `layout.js` setzt sie in die Elemente `<header data-include="header">` und `<footer data-include="footer">` jeder Seite ein.
- So sind Navigation und Bezeichnungen auf allen Seiten garantiert gleich (WCAG 3.2.3 / 3.2.4).
- `aria-current="page"` wird automatisch über das Attribut `data-page` am `<body>` gesetzt. Die aktuelle Seite ist zusätzlich unterstrichen, also nicht nur farblich markiert.
- Mobiles Menü nach dem **Disclosure-Pattern**: Button mit `aria-expanded` und `aria-controls`, `Escape` schließt das Menü und setzt den Fokus zurück. Wenn der Fokus den Header verlässt, schließt das Menü ebenfalls.
- Die Landmark-Elemente (`header`, `main`, `footer`) und der Skip-Link stehen **statisch** im HTML. Nur der Inhalt wird per JavaScript erzeugt.

### Schritt 5 – Seiten angelegt
- **Startseite** mit Hero, Funktionen, Einblick & Medien, Zielgruppen und Preisen. Die Editor-Vorschau im Hero besteht aus echtem Text-Markup statt aus einem Bild. Dadurch bleibt sie skalierbar, ein Screenreader kann sie vorlesen, und es ist kein `alt`-Text nötig.
- **Shop-Mock:** Die Buttons „In den Warenkorb“ geben über `role="status"` eine Meldung aus, die der Screenreader ansagt, ohne dass der Fokus springt (WCAG 4.1.3).
- **Barrierefreiheitserklärung:** übliche Gliederung (Geltungsbereich, Stand der Vereinbarkeit, nicht barrierefreie Inhalte, Erstellung, Feedback, Durchsetzung) mit Inhaltsverzeichnis. Die Texte selbst sind **nicht** ausformuliert.
- **Platzhalterseiten** für die Aufgaben 3–6 mit passender Gliederung.

### Schritt 6 – Barrierefreies Kontaktformular (`kontakt.html` + `js/form.js`)
- Jedes Feld hat ein sichtbares `<label>`, Hinweise sind über `aria-describedby` verknüpft
- `autocomplete`-Attribute (`name`, `email`, `organization`) für WCAG 1.3.5
- Pflichtfelder haben `required` (wird vom Screenreader angesagt) und ein `*` (visuell, `aria-hidden`)
- Beim Absenden mit Fehlern: **Fehlerübersicht** mit Sprunglinks und Fokus; am Feld `aria-invalid="true"`, Fehlertext mit Icon (nicht nur rot) und **konkreter Korrekturhinweis** (WCAG 3.3.1 / 3.3.3)
- Bei Erfolg erscheint eine Statusmeldung über `role="status"`. Es werden keine Daten gesendet.
- `kontakt.html?betreff=barriere` belegt das Anliegen vor. Diesen Link nutzt „Barriere melden“.

---

## 4. Umsetzung Aufgabe 2 – Urheberrecht

### Zielsetzung laut `Spec.md`
1. Integration mehrerer Medienarten: **Bilder & Grafiken**, **Videos & Animationen**, **Musik & Soundeffekte**, **Schriftarten** und **Texte**.
2. Vollständige Dokumentation der Urheberrechtshinweise und Lizenzen aller verwendeten Medien.
3. Sicherstellung der **Verwertungsrechte** (Vervielfältigungsrecht § 15 öUrhG, Zurverfügungstellungsrecht § 18a öUrhG, ggf. Bearbeitungsrecht) für den kommerziellen Betrieb des TNotes-Webshops.

### Methodisches Vorgehen bei Auswahl & Rechteprüfung
1. **Ausschluss nicht-kommerzieller Lizenzen (`NC`):** Da TNotes GmbH ein gewerblicher Webshop mit kostenpflichtigen Tarifen (Pro / Business) ist, wurden sämtliche Medien mit `CC BY-NC` oder unklarer Stock-Lizenz ausgeschlossen.
2. **Prüfung über Wikimedia Commons & offizielle Repositories:** Für externe Bilder, Grafiken, Video- und Audiodateien wurden die Original-Metadaten (Urheber:in, Lizenzversion, Lizenz-URL, Quelle, Dateiformat) direkt über die Wikimedia-Commons-API verifiziert. Für Webfonts wurden die offiziellen WOFF2-Pakete inklusive der zugehörigen `OFL.txt`-Lizenzdateien bezogen.
3. **Prüfung auf Persönlichkeitsrechte (§ 78 öUrhG – Recht am eigenen Bild):** Creative-Commons-Lizenzen decken ausschließlich das Urheberrecht ab, nicht jedoch Bildnisrechte abgebildeter Personen. Bei der Fotoauswahl wurden daher bewusst **personenfreie** Arbeitsplatz-Motive gewählt (ein zwischenzeitlich geprüftes Entwickler-Porträtfoto wurde aus diesem Grund verworfen).
4. **Abgrenzung Sammelwerk vs. Bearbeitung bei `CC BY-SA 4.0`:** Das Video (`split-editor-demo.webm`) und der Soundeffekt (`success-click.wav`) stehen unter `CC BY-SA 4.0`. Sie werden **unverändert** in die Website eingebettet. Rechtlich bildet die Website ein *Sammelwerk* (engl. *Collection*, Abschnitt 1 lit. b CC BY-SA 4.0) und keine Bearbeitung (*Adapted Material*) des jeweiligen Mediums – die ShareAlike-Pflicht greift daher nicht auf die übrigen Inhalte des Webshops über. Dennoch werden vollständige TASL-Angaben und direkte Lizenzlinks ausgegeben.
5. **Prüfung auf Verwertungsgesellschaften (AKM / GEMA):** Bei Musik und Soundeffekten wurde gezielt auf lizenz- und AKM-/GEMA-freies Material unter Creative Commons (Kevin MacLeod, Versatile Virtuoso) geachtet, sodass keine zusätzlichen Tantiemen oder Sende-/Streaming-Meldungen anfallen.
6. **Lokal gehostete Webfonts (Urheberrecht + DSGVO):** Beide Schriftarten (*Inter* und *JetBrains Mono*) stehen unter der **SIL Open Font License 1.1 (OFL-1.1)**, die kommerzielle Web-Einbettung per `@font-face` erlaubt. Die WOFF2-Dateien (inkl. `latin-ext` für deutsche Umlaute ä/ö/ü/ß und €) sowie die Lizenztexte (`Inter-OFL.txt`, `JetBrainsMono-OFL.txt`) liegen **lokal** unter `assets/fonts/`. Es werden keinerlei Verbindungen zu Google Fonts oder anderen externen CDNs aufgebaut (relevant auch für Aufgabe 5 – Datenschutz / Urteil LG München I, Az. 3 O 17493/20).
7. **Gesetzliches Zitatrecht (§ 42f öUrhG) bei Fremdtexten:** Neben den selbst verfassten Website-Texten (Eigenwerk der TNotes GmbH) ist ein kurzes englischsprachiges Originalzitat von John Gruber zur Markdown-Designphilosophie auf `index.html` eingebunden. Alle Voraussetzungen des § 42f Abs. 1 Z 1 öUrhG sind erfüllt:
   - **Belegfunktion:** Der umliegende Fließtext setzt sich inhaltlich mit dem Zitat auseinander (warum TNotes Klartext-Markdown direkt im Git-Repo speichert).
   - **Zulässiger Umfang:** Nur ein einzelner, prägnanter Satz (Kleinzitat).
   - **Unveränderlichkeit & Kennzeichnung:** Wortgetreue Wiedergabe im `<blockquote>`-Element (inkl. `lang="en"` für WCAG 3.1.2 und `cite`-Attribut).
   - **Quellen- und Urheberangabe:** Vollständige Nennung von Autor, Werktitel, Jahr und Original-URL direkt unter dem Zitat sowie in `medien.html`.
8. **Abgrenzung Urheberrecht vs. Markenrecht beim Git-Icon:** Das eingebundene `git-icon.svg` von Jason Long ist urheberrechtlich unter `CC BY 3.0` lizenziert; zusätzlich ist „Git“ eine Marke der Software Freedom Conservancy. In `medien.html` ist explizit dokumentiert, dass das Symbol rein beschreibend (nominativ) zur Kennzeichnung der Git-Integration verwendet wird.

### Übersicht der integrierten Medien (alle 5 Pflichtkategorien)

| Kategorie | Medium / Datei | Urheber:in | Lizenz / Rechtsgrundlage | Kommerzielle Verwertungsrechte | Einsatzort |
|---|---|---|---|---|---|
| **Bild (Foto)** | `assets/img/workspace-code.jpg` | Negative Space | CC0 1.0 | Unbeschränkt frei (Verzichtserklärung), keine Personen abgebildet | `index.html` (`#einblick`) |
| **Grafik (SVG)** | `assets/img/markdown-mark.svg` | Dustin Curtis | CC0 1.0 | Unbeschränkt frei | `index.html` (`#einblick`) |
| **Grafik (SVG)** | `assets/img/git-icon.svg` | Jason Long | CC BY 3.0 | Kommerziell erlaubt gegen Namensnennung (TASL) + Markenhinweis | `index.html` (`#einblick`) |
| **Grafik (SVG)** | `assets/img/workflow-diagram.svg` | TNotes GmbH | Eigenwerk | Vollständige Rechte beim Unternehmen (§§ 10, 14 ff. öUrhG) | `index.html` (`#einblick`) |
| **Grafik (SVG)** | `assets/img/logo.svg` & Inline-Icons | TNotes GmbH | Eigenwerk | Vollständige Rechte beim Unternehmen | Alle Seiten |
| **Video & Poster** | `assets/video/split-editor-demo.webm` & `split-editor-demo-poster.jpg` | JiyuSoftware | CC BY-SA 4.0 | Kommerziell erlaubt gegen TASL; unverändert im Sammelwerk | `index.html` (`#einblick`) |
| **Animation** | CSS-Sync-Status (`css/components.css`, `js/media.js`) | TNotes GmbH | Eigenwerk | Vollständige Rechte beim Unternehmen; pausierbar (WCAG 2.2.2) | `index.html` (`#einblick`) |
| **Musik** | `assets/audio/demo-background-loop.mp3` | Kevin MacLeod | CC BY 3.0 | Kommerziell erlaubt gegen TASL, AKM-/GEMA-frei | `index.html` (`#einblick`) |
| **Soundeffekt** | `assets/audio/success-click.wav` | Versatile Virtuoso | CC BY-SA 4.0 | Kommerziell erlaubt gegen TASL; unverändert im Sammelwerk | `index.html` (`#einblick`) |
| **Schriftart** | Inter 400–800 (`assets/fonts/inter-*.woff2`) | Rasmus Andersson | SIL OFL 1.1 | Kommerziell & Web-Embedding frei; `Inter-OFL.txt` lokal beigelegt | Alle Seiten (`--font-sans`) |
| **Schriftart** | JetBrains Mono 400/700 (`assets/fonts/jetbrains-mono-*.woff2`) | JetBrains s.r.o. | SIL OFL 1.1 | Kommerziell & Web-Embedding frei; `JetBrainsMono-OFL.txt` beigelegt | Alle Seiten (`--font-mono`) |
| **Texte** | Website-Copy, UI-Texte, `split-editor-demo-de.vtt`, Transkripte | TNotes GmbH | Eigenwerk | Vollständige Rechte beim Unternehmen | Alle Seiten |
| **Text (Zitat)** | Originalzitat Markdown-Philosophie (`index.html`) | John Gruber | Zitatrecht (§ 42f öUrhG) | Gesetzliche freie Werknutzung (Belegfunktion, Kleinzitat, Quelle) | `index.html` (`#einblick`) |

### Technische Umsetzung & Barrierefreiheit der neuen Medien
- **Startseite (`index.html`):** Neuer Abschnitt `#einblick` („Einblick & Docs-as-Code-Workflow“) integriert Foto, Workflow-SVG, pausierbare Git-Sync-CSS-Animation, HTML5-`<video>` mit Poster und `<track kind="captions">`, zwei HTML5-`<audio>`-Player (Soundeffekt & Musik), die beiden Technologie-SVGs (Markdown & Git) sowie das Fachzitat – jeweils mit direkter Quellen-/Lizenzangabe und Link auf `medien.html`.
- **Urheberrechtsseite (`medien.html`):** Vollständig ausformuliert (alle Platzhalter/TODOs entfernt) mit Inhaltsverzeichnis, Grundsätzen zur Rechteklärung, kompletter 14-zeiliger Medientabelle, ausführlicher Darstellung der Verwertungsrechte für alle 5 Medienarten sowie rechtlichen Hinweisen zu NC-Ausschluss, Markenrecht und WCAG.
- **Kein Autoplay (WCAG 1.4.2):** Weder `<video>` noch `<audio>` starten automatisch; beide nutzen native, tastaturbedienbare `controls` und `preload="metadata"`.
- **Untertitel & Transkripte (WCAG 1.2.1 / 1.2.2 / 1.2.3):** Das Video enthält deutsche WebVTT-Untertitel (`assets/video/split-editor-demo-de.vtt`) sowie eine ausklappbare Videobeschreibung (`<details class="transcript">`). Auch beide Audiodateien bieten ausklappbare Audiobeschreibungen.
  > **Technischer Hinweis zu `file://`:** Einige Browser blockieren `<track>`-WebVTT-Dateien aus CORS-Gründen beim direkten Öffnen über `file://`. Durch das zusätzlich vorhandene `<details>`-Transkript bleibt das Video auch ohne Webserver barrierefrei; zum Testen der WebVTT-Einblendung im Player genügt `python3 -m http.server 8000`.
- **Animation steuerbar (WCAG 2.2.2 / 2.3.3):** `js/media.js` stellt den Button „Animation pausieren / fortsetzen“ (`aria-pressed`) bereit; bei aktivierter Betriebssystem-Einstellung `prefers-reduced-motion: reduce` bleibt die Animation von Beginn an angehalten.
- **Footer-Navigation (`js/site-config.js`):** Neuer Ankerlink „Einblick & Medien“ (`index.html#einblick`) in der Spalte „Produkt“, sodass die Medien direkt von jeder Seite erreichbar sind.

---

## 5. Umgesetzte WCAG-2.2-AA-Maßnahmen (Stand nach Aufgabe 1 & 2)

| Kriterium | Umsetzung |
|---|---|
| 1.1.1 Nicht-Text-Inhalt | Aussagekräftige `alt`-Texte an allen informativen Bildern/SVGs; dekorative SVGs mit `aria-hidden="true"`; eigenständige SVG-Dateien mit `<title>`/`<desc>` |
| 1.2.1 Reine Audio-/Videoinhalte | Textbeschreibungen/Transkripte (`<details class="transcript">`) für stummes Video, Soundeffekt und Musik-Loop |
| 1.2.2 Untertitel (aufgezeichnet) | Deutsche WebVTT-Untertitel (`<track kind="captions" default>`) am Demo-Video |
| 1.2.3 Audiodeskription / Medienalternative | Vollständige zeitgestempelte Textalternative direkt unter dem Video |
| 1.3.1 Info und Beziehungen | Semantisches HTML, Landmarks, Überschriftenhierarchie, `<figure>`/`<figcaption>`, `<blockquote>`, `<label for>`, Tabellen mit `<th scope>` und `<caption>` |
| 1.3.2 Sinnvolle Reihenfolge | DOM-Reihenfolge entspricht der visuellen Reihenfolge |
| 1.3.5 Eingabezweck | `autocomplete` an Formularfeldern |
| 1.4.1 Nicht nur Farbe | Links unterstrichen, aktive Seite unterstrichen, Fehler mit Icon und Text |
| 1.4.2 Audiokontrolle | Kein `autoplay`; native `controls` für Start, Pause und Lautstärke an Video und Audio |
| 1.4.3 Kontrast (Minimum) | Alle Textfarben ≥ 4.5:1 (21/21 Kombinationen in `tools/contrast-check.py` bestanden) |
| 1.4.4 Textgröße | `rem`-Einheiten, kein `maximum-scale` im Viewport |
| 1.4.10 Reflow | Fluides Grid (`auto-fit/minmax`), Medien skalieren mit `max-width: 100%`, Tabellen in scrollbarem Wrapper |
| 1.4.11 Nicht-Text-Kontrast | Formularrahmen 4.83:1, Fokusring 7.9:1 bzw. 8.72:1 im Footer, Transkript-Rahmen 4.83:1 |
| 1.4.12 Textabstände | Keine festen Höhen bei Textcontainern |
| 1.4.13 Inhalt bei Hover/Fokus | Keine Tooltips oder Hover-Popups |
| 2.1.1 Tastatur | Nur native Elemente (`a`, `button`, `input`, `details/summary`, `video`, `audio`), Escape für das Menü |
| 2.2.2 Pausieren, Stoppen, Ausblenden | Button „Animation pausieren“ (`aria-pressed`) für die CSS-Sync-Animation + `prefers-reduced-motion: reduce` |
| 2.4.1 Blöcke umgehen | Skip-Link auf `#main` |
| 2.4.2 Seitentitel | Eindeutiger `<title>` je Seite |
| 2.4.3 Fokusreihenfolge | Logisch, Fehlerübersicht bzw. Feld bekommt gezielt den Fokus |
| 2.4.4 Linkzweck | Sprechende Linktexte, Logo-Link „TNotes – zur Startseite“ |
| 2.4.5 Mehrere Wege | Hauptnavigation, Footer-Navigation, Inhaltsverzeichnisse (`barrierefreiheit.html`, `medien.html`) |
| 2.4.6 Überschriften/Labels | Beschreibende Überschriften und Labels |
| 2.4.7 Fokus sichtbar | `:focus-visible`-Outline auf allen interaktiven Elementen |
| 2.4.11 Fokus nicht verdeckt | `scroll-padding-top` für den Sticky-Header |
| 2.5.3 Label im Namen | Zugänglicher Name beginnt mit dem sichtbaren Text |
| 2.5.8 Zielgröße (Minimum) | Klickziele mindestens 44 px (auch `<summary>`-Leisten der Transkripte und Pause-Button) |
| 3.1.1 Sprache der Seite | `<html lang="de">` |
| 3.1.2 Sprache von Teilen | `lang="en"` am englischen Fachzitat, Buch-/Seitentitel und englischen Urheber-/Projektnamen |
| 3.2.3 / 3.2.4 Konsistenz | Navigation und Footer aus einer Konfiguration |
| 3.2.6 Hilfe an gleicher Stelle | Footer-Spalte „Hilfe“ auf jeder Seite an derselben Position |
| 3.3.1 / 3.3.2 / 3.3.3 | Fehlererkennung, Labels und Hinweise, Korrekturvorschläge |
| 3.3.7 Redundante Eingabe | Keine Mehrfacheingaben verlangt |
| 3.3.8 Barrierefreie Authentifizierung | Kein Login vorhanden (n. a.) |
| 4.1.2 Name, Rolle, Wert | Native Elemente, `aria-expanded`, `aria-invalid`, `aria-current`, `aria-pressed`, `role="region"` |
| 4.1.3 Statusmeldungen | `role="status"` für Warenkorb- und Formularmeldungen |

---

## 6. Erweiterung: So kommen die restlichen Aufgaben dazu

### Neue Seite anlegen
1. `_template.html` kopieren, z. B. als `faq.html`
2. `<title>`, `<meta name="description">`, `data-page="faq"` und `<h1>` anpassen
3. In `js/site-config.js` einen Eintrag in `mainNav` und/oder `footerNav` ergänzen
4. Fertig. Header und Footer aller Seiten werden automatisch aktualisiert.

### Status pro Aufgabe

| Aufgabe | Datei(en) | Status / Was noch zu tun ist |
|---|---|---|
| **1 – Barrierefreiheit** | `barrierefreiheit.html` | Grundgerüst WCAG 2.2 AA fertig; Platzhalter in `barrierefreiheit.html` durch Erklärungstext ersetzen, WAVE/axe-Ergebnisse unter „Nicht barrierefreie Inhalte“ eintragen |
| **2 – Urheberrecht** | `index.html`, `medien.html`, `css/fonts.css`, `css/tokens.css`, `js/media.js`, `assets/` | **Umgesetzt.** Alle 5 Medienarten lokal eingebunden, kommerzielle Verwertungsrechte geklärt, OFL-Lizenzdateien beigelegt und auf `medien.html` dokumentiert |
| **3 – Marke** | `about.html`, `assets/img/logo.svg` | Offen: Drei Markenformen mit Bild und `alt`-Text einfügen, Nizza-Tabelle befüllen. Neue Markenfarben in `tokens.css` ändern, `contrast-check.py` neu ausführen und neue Grafiken in `medien.html` ergänzen |
| **4 – Lizenz** | `lizenz.html` | Offen: Texte in die drei vorbereiteten Abschnitte schreiben |
| **5 – Datenschutz** | `datenschutz.html` | Offen: Texte einfügen. Für einen Cookie-Banner: neue Datei `js/consent.js`, Banner als nicht-modale Region mit Buttons gleicher Gewichtung, per Tastatur bedienbar, verdeckt keinen Fokus (2.4.11) |
| **6 – Gewerbe** | `impressum.html`, `kontakt.html` | Offen: Impressumsangaben einfügen, Platzhalter „Direkter Kontakt“ befüllen. Firmendaten können zusätzlich in `site-config.js` gepflegt werden |

### Wiederverwendbare Bausteine
- **Buttons:** `.btn .btn--primary` / `.btn--secondary` / `.btn--block`
- **Karten:** `.card` in einem `.grid` (bricht automatisch um)
- **Medienfiguren:** `.media-figure` in `.media-grid`, inkl. `.media-figure__caption` und `.media-credit`
- **Transkripte:** `<details class="transcript"><summary>…</summary><div class="transcript__body">…</div></details>`
- **Statusmeldungen:** `<div class="alert alert--success" role="status">`
- **Formulare:** Markup wie in `kontakt.html` mit `data-validate novalidate`, pro Feld `<p class="form__error" id="FELD-error">`
- **Tabellen:** `<div class="table-wrapper" role="region" aria-labelledby="…" tabindex="0"><table>…`
- **Platzhalter:** `<p class="placeholder">…</p>` (zum Schluss suchen und entfernen: `grep -r placeholder *.html`)
- **Shop-Button:** `<button data-add-to-cart="Produktname">` plus ein Element mit `role="status" data-cart-status`

---

## 7. Prüfungen & empfohlene manuelle Tests vor der Abgabe

### Automatisiert geprüft
- `python3 tools/contrast-check.py`: **21/21 Farbkombinationen bestanden**
- Automatisierter HTML- & Asset-Check aller Seiten (`index.html`, `medien.html`, `about.html`, `barrierefreiheit.html`, `datenschutz.html`, `impressum.html`, `kontakt.html`, `lizenz.html`):
  - genau ein `<h1>` pro Seite, keine übersprungenen Überschriftenebenen
  - keine doppelten IDs, keine defekten internen Links, Anker oder Asset-Pfade (`src` / `href` / `poster` / `@font-face url()`)
  - jedes `<img>` hat einen nicht-leeren `alt`-Text
  - kein `autoplay` auf `<video>` oder `<audio>`, WebVTT-Track syntaktisch gültig, alle OFL-Lizenzdateien vorhanden
  - keine verbleibenden `TODO`- oder `.placeholder`-Reste in `medien.html`

### Empfohlene manuelle Tests im Browser
1. **Lokalen Server starten** (`python3 -m http.server 8000` im Projektordner) und `http://localhost:8000/` öffnen (damit auch `<track kind="captions">` im Video ohne `file://`-CORS-Sperre angezeigt wird).
2. **WAVE** (Browser-Erweiterung) auf jeder Seite: 0 Errors, 0 Contrast Errors.
3. **axe DevTools**: „Scan all of my page“, 0 Issues.
4. **Medien-Check auf `index.html` & `medien.html`:**
   - Webfonts *Inter* und *JetBrains Mono* werden im Netzwerk-Tab ausschließlich lokal geladen (0 Requests an externe Font-CDNs).
   - Video spielt auf Klick mit deutschen Untertiteln ab; Videobeschreibung lässt sich per Tastatur (`Enter`/`Space`) öffnen.
   - Beide Audio-Player starten nicht automatisch und lassen sich per Tastatur bedienen.
   - Button „Animation pausieren“ stoppt die Git-Sync-Animation; bei aktivierter OS-Option „Bewegung reduzieren“ startet sie pausiert.
5. **Nur Tastatur:** Tab, Shift+Tab, Enter, Space, Escape. Jeder Fokus sichtbar? Skip-Link funktioniert? Menü auf schmalem Fenster bedienbar?
6. **Zoom 200 % und 400 %** bzw. Fensterbreite 320 px: kein horizontales Scrollen, Medien und Tabellen brechen sauber um bzw. scrollen im Wrapper.
7. **Screenreader** (NVDA unter Windows bzw. VoiceOver): Alternativtexte, Transkripte, Formularfehler und Warenkorb-Meldungen werden angesagt.
8. Nach Farbänderungen: `python3 tools/contrast-check.py`.

> **Bekannte Einschränkung:** Header und Footer werden per JavaScript erzeugt. Ohne JavaScript sind Skip-Link, Landmarks und Inhalt vorhanden, aber nicht die Navigation. JavaScript gilt bei WCAG als „accessibility supported“, für die Konformität ist das also unproblematisch. Bei Bedarf lassen sich Header und Footer jederzeit statisch in jede Seite kopieren.
