# FOUR BEANS. – WEEC-Webentwicklungsprojekt

**[Live-Website ansehen](https://arash1345.github.io/WEEC-Webentwicklungsprojekt/)**

Webentwicklungsprojekt für die Lehrveranstaltung WEEC an der FH des BFI Wien.

## 1. Projektbeschreibung

FOUR BEANS. ist ein reales Specialty-Coffee-Haus mit zwei Standorten in Wien. Das Café in Penzing liegt in der Nisselgasse, das Café in der Leopoldstadt in der Wolfgang-Schmälzl-Gasse. Die englischsprachige Website stellt das Unternehmen, die Speisekarte, die eigenen Kaffeebohnen und das mobile Coffee Catering vor.

Das Projekt verbindet die Anforderungen der Lehrveranstaltung mit einem praktischen Ziel. Gäste sollen vor einem Besuch die Speisekarte, Adressen und Öffnungszeiten finden. Die Website richtet sich außerdem an Personen, die sich für Kaffee-Catering bei privaten oder geschäftlichen Veranstaltungen interessieren.

## 2. Funktionen

- **Navigation** mit aktiver Seitenmarkierung und einklappbarem Hamburger-Menü auf schmalen Bildschirmen.
- **From Bean to Cup** auf der Startseite. Beim Scrollen wechseln vier Originalfotos von der Bohne bis zum fertigen Latte. Die Schritte lassen sich auch direkt auswählen.
- **Bildergalerie mit Lightbox** zum Vergrößern und Durchblättern der Fotos. Die Galerie lässt sich auch per Tastatur bedienen.
- **Digitale Speisekarte** mit Kategorienfiltern, Produktbeschreibungen, Preisen und den vorliegenden bestätigten Allergenangaben.
- **Automatischer Öffnungsstatus** für beide Standorte. Die Anzeige verwendet `Europe/Vienna`, berücksichtigt die späteren Wochenendöffnungszeiten und aktualisiert sich jede Minute.
- **Demo-Kontaktformular** mit zusätzlichen Feldern für Datum und Gästeanzahl bei Eventanfragen. JavaScript prüft Pflichtfelder, E-Mail-Adresse, Datum und Gästeanzahl.

## 3. Verwendete Technologien

| Technologie | Einsatz im Projekt |
| --- | --- |
| HTML5 | Aufbau der fünf Seiten, semantische Abschnitte, Navigation, Bilder und Formularfelder |
| CSS3 | Farben, Schriften, Abstände, responsive Regeln und dezente Übergänge |
| CSS Flexbox | Navigation, Footer und Anordnung von Buttons und Preisen |
| CSS Grid | Bild-Text-Layouts, Speisekarte und Formularspalten |
| Vanilla JavaScript | Mobilmenü, Kaffeeanimation, Lightbox, Kategorienfilter, Öffnungsstatus und Formularvalidierung |
| Git und GitHub | Versionsverwaltung und Ablage des Projekt-Repositorys |
| IntelliJ IDEA | Bearbeiten der Dateien und Öffnen der Seiten zur lokalen Vorschau |

## 4. Projektstruktur

```text
WEEC-Webentwicklungsprojekt/
├── .gitignore
├── README.md
├── index.html
├── menu.html
├── about.html
├── locations.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── aubergine-plate.webp
    ├── beans-brazil.webp
    ├── beans-flatlay.webp
    ├── beans-guatemala.webp
    ├── beans-guatemala-decaf.webp
    ├── coffee-step-beans.webp
    ├── coffee-step-espresso.webp
    ├── coffee-step-ground.webp
    ├── coffee-step-latte.webp
    ├── favicon.svg
    ├── iced-banana-matcha.webp
    ├── leopoldstadt.webp
    ├── logo.webp
    ├── nisselgasse.webp
    └── smoked-pastrami-burrata.webp
```

- `index.html` ist die Startseite mit Kaffeeanimation, Galerie und Bohnenpräsentation. `menu.html` enthält die Speisekarte und `about.html` stellt die Marke vor.
- `locations.html` zeigt Adressen, Öffnungszeiten und Routenlinks. `contact.html` enthält die Catering-Informationen und das Demo-Formular.
- `css/style.css` enthält die Gestaltung aller Seiten. `js/script.js` enthält die interaktiven Funktionen.
- `images/` enthält Originalfotos, Logo und Favicon. `.gitignore` hält lokale IntelliJ-Dateien wie `.idea/` und `*.iml` aus der Versionsverwaltung heraus.

## 5. Lokale Ausführung

1. Das Repository im Terminal klonen.

   ```bash
   git clone https://github.com/Arash1345/WEEC-Webentwicklungsprojekt.git
   ```

2. In IntelliJ IDEA über **File → Open** den geklonten Ordner `WEEC-Webentwicklungsprojekt` öffnen.
3. Im Projektfenster `index.html` öffnen und über **Open in Browser** im Browser anzeigen. Alternativ lässt sich die Datei im Explorer direkt öffnen.

Die Website läuft als statische Website direkt im Browser. Ein Backend, `npm install` und ein lokaler Build-Prozess sind dafür nicht erforderlich.

## 6. Responsive Design und Barrierefreiheit

Die Layouts passen sich über Media Queries, flexible Grid- und Flexbox-Spalten sowie skalierbare Schriftgrößen an. Auf schmalen Bildschirmen wechseln mehrspaltige Inhalte je nach Abschnitt zu einer Spalte oder werden kompakter angeordnet. Bilder passen sich ihrer Spaltenbreite an und werden außerhalb des Einstiegsbereichs überwiegend verzögert geladen.

Alle Seiten verwenden semantische Bereiche, eine Überschriftenhierarchie, aussagekräftige Alt-Texte für Inhaltsbilder und einen Sprunglink zum Hauptinhalt. Interaktive Elemente haben sichtbare Fokusmarkierungen. Die aktuelle Navigationsseite, ausgewählte Filter und Statusmeldungen werden auch über ARIA-Attribute vermittelt. Das Kontaktformular verwendet sichtbare Labels und zeigt Fehler am jeweiligen Feld an. Bei aktivierter Einstellung `prefers-reduced-motion` entfallen Animationen und Überblendungen.

## 7. Testing und Validierung

| Prüfart | Tatsächliches Ergebnis |
| --- | --- |
| Automatisierter Browsertest in Edge, Phase 6 | Alle fünf Seiten bei 320, 375, 390, 768, 1024, 1440 und 1920 px, insgesamt 35 Seiten-Breiten-Kombinationen. Im abschließenden Durchlauf gab es keine horizontalen Überläufe und keine unbehandelten JavaScript-Fehler. |
| Gezielte Browsertests in Edge, Phase 7 | 30 Bildreferenzen wurden erfolgreich geladen. Menüfilter, Lightbox, manuelle Kaffee-Schrittauswahl, Öffnungsstatus und dynamische Formularfelder wurden erneut geprüft. Die Filtermeldung war im Accessibility Tree vorhanden. |
| Manuelle Prüfung | Die mobile Ansicht wurde zusätzlich manuell überprüft. |
| Lokale technische Prüfung | 116 lokale Datei- und Sprungverweise wurden geprüft. Zusätzlich wurden HTML-Verschachtelung, IDs, Alt-Attribute, Formular-Labels und JavaScript-Syntax kontrolliert. |
| Offizielle HTML-Validierung | Der W3C Nu HTML Checker lieferte für alle fünf HTML-Seiten keine Meldungen. |
| Offizielle CSS-Validierung | Der W3C-CSS-Validator im CSS3-Profil beanstandete `clip-path` und meldete, dass er CSS-Variablen nicht vollständig statisch prüft. `clip-path` ist in CSS Masking spezifiziert und wurde in Edge erfolgreich angewendet. Der CSS-Validator meldete den Check als nicht bestanden. |

[W3C Nu HTML Checker](https://validator.w3.org/nu/) · [W3C CSS Validator](https://jigsaw.w3.org/css-validator/) · [W3C-Spezifikation zu `clip-path`](https://www.w3.org/TR/css-masking-1/#the-clip-path)

## 8. Deployment

Die Website wurde erfolgreich über GitHub Pages aus dem Branch `main` und dem Root-Verzeichnis `/(root)` veröffentlicht. Die Live-Website wurde nach der Bereitstellung manuell im Browser geöffnet. Die Projektdateien liegen im [GitHub-Repository](https://github.com/Arash1345/WEEC-Webentwicklungsprojekt).

Die Veröffentlichungsquelle wurde wie folgt eingerichtet.

1. Auf GitHub das Repository öffnen und prüfen, ob der gewünschte Projektstand auf `main` liegt.
2. Unter **Settings → Pages** bei **Build and deployment** die Veröffentlichungsquelle **Deploy from a branch** auswählen.
3. Den Branch `main` und den Ordner `/(root)` auswählen und mit **Save** bestätigen. In diesem Ordner liegt `index.html`.
4. Nach erfolgreicher Bereitstellung die von GitHub unter **Pages** angezeigte Adresse öffnen. Dort die Navigation, Bilder und interaktiven Funktionen erneut prüfen.

[GitHub-Dokumentation zur Veröffentlichungsquelle](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 9. Bekannte Einschränkungen

- Das Kontaktformular ist eine Demo. Es prüft Eingaben im Browser und versendet keine Nachrichten.
- Der Öffnungsstatus basiert auf den regulären Öffnungszeiten. Individuelle Feiertagsabweichungen werden nicht berücksichtigt.
- Vor einem kommerziellen Einsatz müssen die Allergenangaben vollständig überprüft werden. Offene Angaben sind als TODO-Kommentare in `menu.html` markiert.
- Ein vollständiger Test mit einem Screenreader wurde nicht durchgeführt.

## 10. KI-Unterstützung

ChatGPT und Codex wurden bei der Planung der Projektphasen, der Umsetzung der fünf Seiten in HTML, CSS und JavaScript, der responsiven Optimierung und der technischen Prüfung eingesetzt. Codex bearbeitete die Projektdateien, führte automatisierte Browser- und Dateiprüfungen durch und übermittelte die Dateien an die offiziellen W3C-Validatoren. Auch diese README wurde mit KI-Unterstützung erstellt.

Die Projektvorgaben, Originalbilder, Unternehmensdaten und Speisekarteninformationen kamen vom Projektverantwortlichen. Er gab nach Browserprüfungen Feedback zu Design und Funktionen und führte die Git-Commits und Pushes selbst aus.
