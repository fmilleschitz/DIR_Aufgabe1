# Dokumentation – TNotes Webshop

Hier halte ich fest, welche Schritte ich beim Aufbau des Grundgerüsts gemacht habe, warum ich mich technisch so entschieden habe und wie man die restlichen Aufgaben einbaut.

> **Hinweis:** Rechtliche Texte (Barrierefreiheitserklärung, Lizenz, Datenschutz, Impressum) sind **nicht** ausformuliert. Diese Seiten enthalten nur die Gliederung (Überschriften) und gestrichelte Platzhalter-Boxen (`.placeholder`).

---

## 1. Ausgangslage und Analyse

**Gelesene Unterlagen:** `Spec.md` (Aufgaben 1–6) und `Unternehmen.md` (Firmendaten).

| Punkt | Wert aus `Unternehmen.md` | Wo es im Gerüst vorkommt |
|---|---|---|
| Name / Rechtsform | TNotes GmbH | `js/site-config.js`, Footer |
| Produkt | Markdown-Editor mit Git-Anbindung | Startseite (Hero, Funktionen) |
| Zielgruppe | Entwickler:innen, Ingenieur:innen, Studierende, techn. Redakteur:innen | Startseite, Abschnitt „Für wen ist TNotes?“ |
| Geschäftsmodell | Freemium, Unternehmen zahlen | Preise: Free / Pro / Business |
| Verarbeitete Daten | Name, E-Mail, Rechnungsdaten, IP, Geräte-ID, Absturzberichte | Gliederung von `datenschutz.html`, Kontaktformular |
| Standort / Team | Wien, 9 Mitarbeitende | Footer, Gliederung von `about.html` |

**Was ich daraus abgeleitet habe:**
- Laut Spec ist kein Backend nötig, deshalb ist das eine **statische Website** aus HTML, CSS und Vanilla-JavaScript. Es gibt keinen Build-Schritt und keine Abhängigkeiten. Die Seite lässt sich direkt per Doppelklick auf `index.html` öffnen.
- Schwerpunkt ist **Aufgabe 1 (WCAG 2.2 AA)**. Barrierefreiheit steckt deshalb schon in der Grundstruktur (Tokens, Komponenten, Layout) und wird nicht erst am Ende ergänzt.
- Die Aufgaben 2–6 sollen sich leicht nachrüsten lassen. Dafür gibt es eine zentrale Navigation, eine Seitenvorlage und fertige Platzhalterseiten.

---

## 2. Projektstruktur

```
DIR_Aufgabe1/
├── index.html               Startseite: Hero, Funktionen, Zielgruppen, Preise (Shop-Mock)
├── barrierefreiheit.html    Aufgabe 1 – Gliederung der Barrierefreiheitserklärung
├── medien.html              Aufgabe 2 – Tabelle für Urheberrechts-/Lizenzhinweise
├── about.html               Aufgabe 3 – Team, 3 Markenformen, Nizza-Klassen-Tabelle
├── lizenz.html              Aufgabe 4 – Gliederung Lizenzbedingungen
├── datenschutz.html         Aufgabe 5 – Gliederung nach den Datenarten aus Unternehmen.md
├── kontakt.html             Aufgabe 6 – barrierefreies Kontaktformular (Mock)
├── impressum.html           Aufgabe 6 – Platzhalter Impressum
├── _template.html           Vorlage für neue Seiten
├── css/
│   ├── main.css             bindet alle Teile ein (nur diese Datei wird verlinkt)
│   ├── tokens.css           Design-Tokens: Farben, Schriften, Abstände (eine Quelle)
│   ├── fonts.css            Platzhalter für lokal gehostete Webfonts (Aufgabe 2)
│   ├── base.css             Reset, Typografie, Fokus, Skip-Link, Utilities
│   ├── layout.css           Container, Header, Navigation, Footer
│   └── components.css       Buttons, Karten, Preise, Formulare, Alerts, Tabellen
├── js/
│   ├── site-config.js       Navigation und Firmendaten (EINE Stelle für alle Seiten)
│   ├── layout.js            baut Header und Footer aus site-config.js
│   ├── form.js              barrierefreie Formularvalidierung (Mock)
│   └── shop.js              „In den Warenkorb“-Mock mit Statusmeldung
├── assets/img/logo.svg      Logo / Favicon (Platzhalter bis Aufgabe 3)
└── tools/contrast-check.py  prüft alle Farbpaare gegen WCAG AA
```

---

## 3. Arbeitsschritte

### Schritt 1 – Technologie gewählt
Ich verwende reines HTML/CSS/JS, weil:
- das ohne Build-Tools und Server läuft (auch über `file://`),
- WAVE und axe DevTools direkt auf den Seiten arbeiten können,
- die Abgabe so leicht nachvollziehbar ist.

### Schritt 2 – Farbschema und Design-Tokens festgelegt (`css/tokens.css`)
- Alle Farben, Schriftgrößen und Abstände sind CSS-Variablen. Das sorgt für ein **einheitliches Design**, das die Spec verlangt („Farbschema, Typografie, Layout“).
- Die Farbpalette basiert auf Indigo (`#4338ca`) als Primärfarbe und Teal (`#0f766e`) als Akzent, dazu neutrale Grautöne.
- **Jede Text-/Hintergrund-Kombination wurde rechnerisch geprüft**, siehe Schritt 7.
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
- **Startseite** mit Hero, Funktionen, Zielgruppen und Preisen. Die Editor-Vorschau besteht aus echtem Text-Markup statt aus einem Bild. Dadurch bleibt sie skalierbar, ein Screenreader kann sie vorlesen, und es ist kein alt-Text nötig.
- **Shop-Mock:** Die Buttons „In den Warenkorb“ geben über `role="status"` eine Meldung aus, die der Screenreader ansagt, ohne dass der Fokus springt (WCAG 4.1.3).
- **Barrierefreiheitserklärung:** übliche Gliederung (Geltungsbereich, Stand der Vereinbarkeit, nicht barrierefreie Inhalte, Erstellung, Feedback, Durchsetzung) mit Inhaltsverzeichnis. Die Texte selbst sind **nicht** ausformuliert.
- **Platzhalterseiten** für die Aufgaben 2–6 mit passender Gliederung.

### Schritt 6 – Barrierefreies Kontaktformular (`kontakt.html` + `js/form.js`)
- Jedes Feld hat ein sichtbares `<label>`, Hinweise sind über `aria-describedby` verknüpft
- `autocomplete`-Attribute (`name`, `email`, `organization`) für WCAG 1.3.5
- Pflichtfelder haben `required` (wird vom Screenreader angesagt) und ein `*` (visuell, `aria-hidden`)
- Beim Absenden mit Fehlern passiert Folgendes:
  - **Fehlerübersicht** mit Sprunglinks zu den Feldern, die den Fokus bekommt
  - am Feld selbst: `aria-invalid="true"`, Fehlertext mit Icon (nicht nur rot) und **konkreter Korrekturhinweis** (WCAG 3.3.1 / 3.3.3)
- Nach dem ersten Absendeversuch wird live beim Verlassen eines Feldes erneut geprüft
- Bei Erfolg erscheint eine Statusmeldung über `role="status"`. Es werden keine Daten gesendet.
- `kontakt.html?betreff=barriere` belegt das Anliegen vor. Diesen Link nutzt „Barriere melden“.
- `form.js` funktioniert **mit jedem Formular**, das `data-validate` trägt, also auch für spätere Formulare (z. B. Checkout).

### Schritt 7 – Prüfung
- `python3 tools/contrast-check.py`: **20/20 Farbkombinationen bestanden**
- Skript-Check aller HTML-Dateien: genau ein `<h1>` pro Seite, keine doppelten IDs, keine kaputten internen Links oder Anker, jedes Formularfeld hat ein Label
- **Noch offen (manuell):** In dieser Umgebung gab es keinen Browser, deshalb habe ich WAVE und axe DevTools **noch nicht** laufen lassen. Bitte im Browser prüfen (siehe Abschnitt 6).

---

## 4. Umgesetzte WCAG-2.2-AA-Maßnahmen

| Kriterium | Umsetzung |
|---|---|
| 1.1.1 Nicht-Text-Inhalt | Dekorative SVGs mit `aria-hidden="true"`, Logo-Datei mit `<title>` |
| 1.3.1 Info und Beziehungen | Semantisches HTML, Landmarks, Überschriftenhierarchie, `<label for>`, Tabellen mit `<th scope>` und `<caption>` |
| 1.3.2 Sinnvolle Reihenfolge | DOM-Reihenfolge entspricht der visuellen Reihenfolge |
| 1.3.5 Eingabezweck | `autocomplete` an Formularfeldern |
| 1.4.1 Nicht nur Farbe | Links unterstrichen, aktive Seite unterstrichen, Fehler mit Icon und Text |
| 1.4.3 Kontrast (Minimum) | Alle Textfarben ≥ 4.5:1 (siehe `tools/contrast-check.py`) |
| 1.4.4 Textgröße | `rem`-Einheiten, kein `maximum-scale` im Viewport |
| 1.4.10 Reflow | Fluides Grid (`auto-fit/minmax`), Code-Vorschau bricht um, Tabellen in scrollbarem Wrapper |
| 1.4.11 Nicht-Text-Kontrast | Formularrahmen 4.83:1, Fokusring 7.9:1 bzw. 8.72:1 im Footer |
| 1.4.12 Textabstände | Keine festen Höhen bei Textcontainern |
| 1.4.13 Inhalt bei Hover/Fokus | Keine Tooltips oder Hover-Popups |
| 2.1.1 Tastatur | Nur native Elemente (`a`, `button`, `input`), Escape für das Menü |
| 2.4.1 Blöcke umgehen | Skip-Link auf `#main` |
| 2.4.2 Seitentitel | Eindeutiger `<title>` je Seite |
| 2.4.3 Fokusreihenfolge | Logisch, Fehlerübersicht bzw. Feld bekommt gezielt den Fokus |
| 2.4.4 Linkzweck | Sprechende Linktexte, Logo-Link „TNotes – zur Startseite“ |
| 2.4.5 Mehrere Wege | Hauptnavigation, Footer-Navigation, Inhaltsverzeichnis |
| 2.4.6 Überschriften/Labels | Beschreibende Überschriften und Labels |
| 2.4.7 Fokus sichtbar | `:focus-visible`-Outline auf allen interaktiven Elementen |
| 2.4.11 Fokus nicht verdeckt | `scroll-padding-top` für den Sticky-Header |
| 2.5.3 Label im Namen | Zugänglicher Name beginnt mit dem sichtbaren Text |
| 2.5.8 Zielgröße (Minimum) | Klickziele mindestens 44 px (Checkbox 24 px plus klickbares Label) |
| 3.1.1 Sprache der Seite | `<html lang="de">` |
| 3.2.3 / 3.2.4 Konsistenz | Navigation und Footer aus einer Konfiguration |
| 3.2.6 Hilfe an gleicher Stelle | Footer-Spalte „Hilfe“ auf jeder Seite an derselben Position |
| 3.3.1 / 3.3.2 / 3.3.3 | Fehlererkennung, Labels und Hinweise, Korrekturvorschläge |
| 3.3.7 Redundante Eingabe | Keine Mehrfacheingaben verlangt |
| 3.3.8 Barrierefreie Authentifizierung | Kein Login vorhanden (n. a.) |
| 4.1.2 Name, Rolle, Wert | Native Elemente, `aria-expanded`, `aria-invalid`, `aria-current` |
| 4.1.3 Statusmeldungen | `role="status"` für Warenkorb- und Formularmeldungen |

---

## 5. Erweiterung: So kommen die restlichen Aufgaben dazu

### Neue Seite anlegen
1. `_template.html` kopieren, z. B. als `faq.html`
2. `<title>`, `<meta name="description">`, `data-page="faq"` und `<h1>` anpassen
3. In `js/site-config.js` einen Eintrag in `mainNav` und/oder `footerNav` ergänzen
4. Fertig. Header und Footer aller Seiten werden automatisch aktualisiert.

### Pro Aufgabe

| Aufgabe | Datei(en) | Was zu tun ist |
|---|---|---|
| **1 – Barrierefreiheit** | `barrierefreiheit.html` | Platzhalter durch die Erklärung ersetzen, WAVE/axe-Ergebnisse unter „Nicht barrierefreie Inhalte“ eintragen |
| **2 – Urheberrecht** | `medien.html`, `css/fonts.css`, `assets/` | Medien in `assets/img`, `assets/video`, `assets/audio`, `assets/fonts` ablegen, je Medium eine Tabellenzeile ergänzen. Schriften **lokal** einbinden (Vorlage in `fonts.css`) und in `tokens.css` bei `--font-sans` eintragen. Videos mit `<track kind="captions">`, Audio mit Transkript, kein Autoplay (WCAG 1.2.x, 1.4.2) |
| **3 – Marke** | `about.html`, `assets/img/logo.svg` | Drei Markenformen mit Bild und `alt`-Text einfügen, Nizza-Tabelle befüllen. Neue Markenfarben in `tokens.css` ändern und danach `contrast-check.py` neu ausführen |
| **4 – Lizenz** | `lizenz.html` | Texte in die drei vorbereiteten Abschnitte schreiben |
| **5 – Datenschutz** | `datenschutz.html` | Texte einfügen. Für einen Cookie-Banner: neue Datei `js/consent.js`, Banner als nicht-modale Region mit Buttons gleicher Gewichtung, per Tastatur bedienbar, verdeckt keinen Fokus (2.4.11) |
| **6 – Gewerbe** | `impressum.html`, `kontakt.html` | Impressumsangaben einfügen, Platzhalter „Direkter Kontakt“ befüllen. Firmendaten können zusätzlich in `site-config.js` gepflegt werden |

### Wiederverwendbare Bausteine
- **Buttons:** `.btn .btn--primary` / `.btn--secondary` / `.btn--block`
- **Karten:** `.card` in einem `.grid` (bricht automatisch um)
- **Statusmeldungen:** `<div class="alert alert--success" role="status">`
- **Formulare:** Markup wie in `kontakt.html` mit `data-validate novalidate`, pro Feld `<p class="form__error" id="FELD-error">`
- **Tabellen:** `<div class="table-wrapper" role="region" aria-labelledby="…" tabindex="0"><table>…`
- **Platzhalter:** `<p class="placeholder">…</p>` (zum Schluss suchen und entfernen: `grep -r placeholder *.html`)
- **Shop-Button:** `<button data-add-to-cart="Produktname">` plus ein Element mit `role="status" data-cart-status`

---

## 6. Empfohlene manuelle Tests vor der Abgabe

1. **WAVE** (Browser-Erweiterung) auf jeder Seite: 0 Errors, 0 Contrast Errors
2. **axe DevTools**: „Scan all of my page“, 0 Issues
3. **Nur Tastatur:** Tab, Shift+Tab, Enter, Space, Escape. Jeder Fokus sichtbar? Skip-Link funktioniert? Menü auf schmalem Fenster bedienbar?
4. **Zoom 200 % und 400 %** bzw. Fensterbreite 320 px: kein horizontales Scrollen, nichts abgeschnitten
5. **Textabstände** mit dem „Text Spacing“-Bookmarklet: nichts überlappt
6. **Screenreader** (NVDA unter Windows bzw. VoiceOver): Formularfehler und Warenkorb-Meldungen werden angesagt
7. Nach Farbänderungen: `python3 tools/contrast-check.py`

> **Bekannte Einschränkung:** Header und Footer werden per JavaScript erzeugt. Ohne JavaScript sind Skip-Link, Landmarks und Inhalt vorhanden, aber nicht die Navigation. JavaScript gilt bei WCAG als „accessibility supported“, für die Konformität ist das also unproblematisch. Bei Bedarf lassen sich Header und Footer jederzeit statisch in jede Seite kopieren.
