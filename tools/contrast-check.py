#!/usr/bin/env python3
"""
Prüft die Farbkontraste der Design-Tokens gegen WCAG 2.2 AA.
Aufruf:  python3 tools/contrast-check.py

Anforderungen:
  - Normaler Text:            >= 4.5 : 1   (SC 1.4.3)
  - Großer Text (>= 24px / 18.66px fett): >= 3 : 1
  - UI-Komponenten / Fokus:   >= 3 : 1     (SC 1.4.11)

Bei neuen Farbkombinationen einfach eine Zeile in PAIRS ergänzen.
"""

def luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    rgb = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]


def ratio(fg: str, bg: str) -> float:
    l1, l2 = luminance(fg), luminance(bg)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


# (Beschreibung, Vordergrund, Hintergrund, Mindestwert)
PAIRS = [
    ("Text auf Weiß",                 "#1a1f2b", "#ffffff", 4.5),
    ("Text auf Surface",              "#1a1f2b", "#f4f6fb", 4.5),
    ("Text auf Surface-Accent",       "#1a1f2b", "#eef0fd", 4.5),
    ("Gedämpfter Text auf Weiß",      "#4a5568", "#ffffff", 4.5),
    ("Gedämpfter Text auf Surface",   "#4a5568", "#f4f6fb", 4.5),
    ("Link/Primary auf Weiß",         "#4338ca", "#ffffff", 4.5),
    ("Link/Primary auf Surface",      "#4338ca", "#f4f6fb", 4.5),
    ("Primary auf Surface-Accent",    "#4338ca", "#eef0fd", 4.5),
    ("Primary-Hover auf Surface-Acc.", "#3730a3", "#eef0fd", 4.5),
    ("Weiß auf Primary (Button)",     "#ffffff", "#4338ca", 4.5),
    ("Weiß auf Primary-Hover",        "#ffffff", "#3730a3", 4.5),
    ("Akzent (Häkchen/SVG-Text) auf Weiß", "#0f766e", "#ffffff", 4.5),
    ("Weiß auf Code-Teal (Farbmarke)", "#ffffff", "#0f766e", 4.5),
    ("Formularrahmen auf Weiß",       "#6b7280", "#ffffff", 3.0),
    ("Fehler auf Weiß",               "#b91c1c", "#ffffff", 4.5),
    ("Fehler auf Fehler-Hintergrund", "#b91c1c", "#fef2f2", 4.5),
    ("Erfolg auf Erfolg-Hintergrund", "#166534", "#f0fdf4", 4.5),
    ("Footer-Text",                   "#e2e8f0", "#151a26", 4.5),
    ("Footer-Text gedämpft",          "#b6c0d4", "#151a26", 4.5),
    ("Footer-Links",                  "#c7d2fe", "#151a26", 4.5),
    ("Fokusring auf Weiß",            "#4338ca", "#ffffff", 3.0),
    ("Fokusring im Footer",           "#a5b4fc", "#151a26", 3.0),
]

if __name__ == "__main__":
    failed = 0
    for name, fg, bg, minimum in PAIRS:
        r = ratio(fg, bg)
        ok = r >= minimum
        failed += not ok
        print(f"{'OK  ' if ok else 'FAIL'} {r:5.2f}:1 (min {minimum}:1)  {name}  {fg} auf {bg}")
    print(f"\n{len(PAIRS) - failed}/{len(PAIRS)} Kombinationen bestanden.")
    raise SystemExit(1 if failed else 0)
