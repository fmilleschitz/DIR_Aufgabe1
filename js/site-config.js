/* ==========================================================================
   Zentrale Seitenkonfiguration
   --------------------------------------------------------------------------
   NEUE SEITE HINZUFÜGEN:
   1. _template.html kopieren und umbenennen (z. B. "faq.html")
   2. <title>, <meta description> und data-page="faq" im <body> anpassen
   3. Hier einen Eintrag in "mainNav" und/oder "footerNav" ergänzen
   → Header & Footer aller Seiten werden automatisch aktualisiert.
   ========================================================================== */

window.SITE = {
  name: "TNotes",
  company: "TNotes GmbH",
  tagline: "Markdown-Editor für technische Dokumentation mit Git-Anbindung.",
  location: "Wien, Österreich",

  /* Hauptnavigation im Header.
     "id" muss dem data-page-Attribut des <body> der Zielseite entsprechen,
     damit aria-current="page" korrekt gesetzt wird. */
  mainNav: [
    { id: "home",    label: "Start",     href: "index.html" },
    { id: "about",   label: "Über uns",  href: "about.html" },
    { id: "lizenz",  label: "Lizenz",    href: "lizenz.html" },
    { id: "kontakt", label: "Kontakt",   href: "kontakt.html" }
  ],

  /* Footer-Spalten. Jede Gruppe wird als eigene <nav> mit Überschrift gerendert. */
  footerNav: [
    {
      heading: "Produkt",
      links: [
        { id: "home",  label: "Funktionen",        href: "index.html#funktionen" },
        { id: "home",  label: "Einblick & Medien", href: "index.html#einblick" },
        { id: "home",  label: "Preise",            href: "index.html#preise" },
        { id: "about", label: "Über uns",          href: "about.html" }
      ]
    },
    {
      heading: "Rechtliches",
      links: [
        { id: "impressum",        label: "Impressum",                 href: "impressum.html" },
        { id: "datenschutz",      label: "Datenschutzerklärung",      href: "datenschutz.html" },
        { id: "lizenz",           label: "Lizenzbedingungen",         href: "lizenz.html" },
        { id: "medien",           label: "Medien & Quellen",          href: "medien.html" },
        { id: "barrierefreiheit", label: "Barrierefreiheitserklärung", href: "barrierefreiheit.html" }
      ]
    },
    {
      /* "Hilfe" steht auf jeder Seite an derselben Stelle (WCAG 3.2.6 Consistent Help) */
      heading: "Hilfe",
      links: [
        { id: "kontakt", label: "Kontakt & Support", href: "kontakt.html" },
        { id: "barrierefreiheit", label: "Barriere melden", href: "barrierefreiheit.html#feedback" }
      ]
    }
  ]
};
