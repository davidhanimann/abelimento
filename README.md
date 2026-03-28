# Abelimento - Website für einen jungen Chor

Eine moderne, responsive Website für einen Chor, der klassische und religiöse Musik singt.

## Features

- 🎨 **Modernes Design** - Elegantes, professionelles Erscheinungsbild
- 📱 **Responsive** - Funktioniert perfekt auf Desktop, Tablet und Mobilgeräten
- 🎵 **Optimiert für Chöre** - Speziell gestaltet für einen jungen, ambitionierten Chor
- ⚡ **Schnell geladen** - Minimale Abhängigkeiten, reine HTML/CSS/JS
- 🎯 **Benutzerfreundlich** - Einfach zu navigieren und zu bearbeiten

## Struktur

```
abelimento/
├── index.html      # Hauptseite mit allen Abschnitten
├── styles.css      # Styling und Layout
├── script.js       # Interaktivität und Animationen
└── README.md       # Diese Datei
```

## Abschnitte

### 🏠 Home
- Hero-Bereich mit Claim des Chores
- Call-to-Action Button

### 📖 Über uns
- Beschreibung des Chores
- Werte und Philosophie
- Fokus auf klassische und religiöse Musik (nicht religiös, aber kunstvolle Interpretationen)

### 🎼 Repertoire
- Überblick über Musikperioden
- Renaissance & Barock
- Klassik & Romantik
- Moderne & Zeitgenössisch
- Hinweis: Keine Schnipplieder oder Unterhaltungsmusik

### 📞 Kontakt
- Kontaktinformationen
- Probentermine
- Kontaktformular
- Social Media (optional)

## Anpassung

### Wichtige Informationen eintragen

Öffne `index.html` und ersetze folgende Platzhalter:

1. **Probentermine** - Suche nach `[Tag]`, `[Zeit]` und `[Ort]`
   ```html
   Jeden [Tag] von [Zeit] bis [Zeit] in [Ort]
   ```

2. **Kontaktdaten** - Ersetze Telefonnummer und E-Mail
   ```html
   <a href="mailto:kontakt@abelimento.de">kontakt@abelimento.de</a>
   <a href="tel:+4912345678">+49 (0) 123 456 78</a>
   ```

3. **Ort/Stadtteil** - Ersetze `[Stadt/Region]`

### Design anpassen

Die Farben sind in `styles.css` in den CSS-Variablen definiert:

```css
:root {
    --primary: #7c6ba8;           /* Hauptfarbe (Violett) */
    --accent: #d4a574;            /* Akzentfarbe (Gold) */
    --text-dark: #2c2c2c;         /* Dunkler Text */
    --bg-light: #f8f7fc;          /* Heller Hintergrund */
}
```

Du kannst diese Farben ändern, um das Design an eure Vorlieben anzupassen.

### Formular-Backend

Das Kontaktformular aktualisiert derzeit nur die UI. Um echte E-Mails zu versenden, musst du:

1. Ein Backend-Service einrichten (z.B. mit Node.js, Python, PHP)
2. Die Formular-Submission in `script.js` konfigurieren
3. Oder einen Service wie Formspree.io verwenden

Beispiel mit Formspree (kostenlos):
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Bilder hinzufügen

Die Website enthält derzeit SVG-Platzhalter. Um echte Bilder hinzuzufügen:

1. Speichere Bilder im selben Verzeichnis
2. Ersetze `style="background-color: var(--white);"` mit `style="background-image: url('path/to/image.jpg');"`

## Installation & Start

Die Website benötigt keinen speziellen Server:

1. **Mit Live Server (VS Code):**
   - Installiere die "Live Server" Extension
   - Rechtsklick auf `index.html` → "Open with Live Server"

2. **Manuell:**
   - Öffne `index.html` direkt im Browser

3. **Mit Python (localhost Server):**
   ```bash
   python -m http.server 8000
   ```
   Dann öffne: `http://localhost:8000`

## Deployment

### Option 1: Kostenlos mit GitHub Pages
1. Erstelle ein GitHub Repository
2. Pushe deine Dateien
3. Gehe zu Settings → Pages → Stelle "main" Branch ein
4. Deine Website ist dann unter `https://username.github.io/abelimento` verfügbar

### Option 2: Shared Hosting
1. Lade die Dateien auf deinen Server
2. Stelle sicher, dass `index.html` im Root-Verzeichnis ist

### Option 3: Subdomain
Mit deinem eigenen Server und Domain - einfach alle Dateien hochladen.

## Browser-Unterstützung

- Chrome/Edge (neueste Versionen)
- Firefox (neueste Versionen)
- Safari (neueste Versionen)
- Mobile Browser auf iOS und Android

## Tipps für den Chor

### Inhalte verbessern
- Füge Fotos von Auftritten hinzu
- Erstelle eine "Auftritt"-Seite mit vergangenen und zukünftigen Events
- Liste bekannte Werke im Repertoire im Detail auf
- Schreibe über Dirigent/in und das Team

### Marketing
- Teile Videos von Proben oder Auftritten
- Nutze Social Media Buttons
- Ergänze mit Kundenstimmen oder Kritiken

### Community
- Erstelle einen Newsletter-Signup
- Füge Blog-Artikel über Stücke oder Musiker hinzu
- Integriere YouTube-Videos von Performances

## Lizenz

Diese Website ist für den kostenlosen Gebrauch verfügbar.

## Support

Für Fragen zur Anpassung oder zur technischen Umsetzung, wende dich an einen Webentwickler.

---

**Viel Erfolg mit eurer Chor-Website! 🎵**
