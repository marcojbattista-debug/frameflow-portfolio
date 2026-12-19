# FRAMEFLOW — Website

Professionelle Portfolio-Website für die Video-Editing-Marke **FRAMEFLOW** (`frameflowmedia.eu`).
Dark-Navy-Design mit dem Marken-Cyan `#12C4F4`, umgesetzt mit **React + Vite + Tailwind CSS v4**.
Der Production-Build erzeugt eine weitgehend selbstcontainte `dist/index.html` (JS/CSS/Schriften/Bilder sind eingebettet).

## Inhalte bearbeiten (ohne Code-Kenntnisse)

Alle Texte, Links, Projekte, Leistungen und Kontaktdaten liegen zentral in:

```
src/content/site.ts
```

Dort kannst du u. a. ändern:

- `brand.email` / `brand.domain` / `brand.youtube`
- `hero` (Headline, Untertitel, Buttons, Chips)
- `projects` (drei TikTok-Clips plus Paul-Freerider-Content, Titel, Beschreibungen, Vorschaubilder und Views)
- `services` (die fünf Leistungskarten mit Aufzählungen)
- `about` (Vorstellungstexte und Editing-Fokus)
- `contact` (Texte und Formular-Projektarten)
- `footer` (Rechts-Links)

**Bilder ersetzen:** Die drei TikTok-Vorschaubilder liegen unter `src/assets/work/project-1.jpg … project-3.jpg`.
Das Hero-Bild liegt unter `src/assets/img/hero-editorial.jpg`; die About-Sektion verwendet bewusst kein Foto.
Einfach Bilddateien mit gleichem Namen überschreiben (am besten JPG, ca. 1200 px breit) und danach `npm run build` ausführen.

**Logo:** Das FRAMEFLOW-Logo ist als gestochen scharfe Schrift-Marke in `src/components/Logo.tsx` umgesetzt
(`FRAME` weiß, `FLOW` cyan, Claim „VIDEO EDITING · CONTENT · STUDIO"). Falls die originale Logo-Datei
(PNG/SVG) vorliegt, kann sie unter `src/assets/` abgelegt und in `Logo.tsx` per `<img src={...}>` eingebunden werden.

**Impressum / Datenschutz:** Platzhalter-Inhalte in `src/components/LegalPage.tsx` — vor dem Live-Gang mit den
echten Pflichtangaben befüllen.

## Entwicklung & Build

```bash
npm install        # Abhängigkeiten installieren
npm run dev        # lokaler Dev-Server (http://localhost:5173)
npm run build      # Production-Build nach dist/
npm run preview    # Build lokal ansehen (http://localhost:4173)
```

## Struktur

```
index.html                  SEO-Head, Meta/OG-Tags, JSON-LD, Icons
public/                     statische Dateien (Favicon, OG-Cover, robots.txt, sitemap.xml)
src/content/site.ts         alle redaktionellen Inhalte (zentral bearbeitbar)
src/components/             Header, Hero, Portfolio, Services, About, Contact, Footer, LegalPage, Logo …
src/hooks/                  useScrollSpy
src/assets/                 lokal gehostete Schriften + Bilder (werden eingebunden)
docs/DOMAIN-UND-DNS-IONOS.md  Anleitung für Domain, IONOS-Mail und DNS (MX/E-Mails bleiben erhalten)
```

## Technik-Hinweise

- Keine TikTok-/YouTube-Einbettungen: Portfolio-Karten verlinken auf TikTok-Originalclips bzw. den YouTube-Kanal
  von Paul Freerider. Keine Drittanbieter-Cookies/Tracking dadurch.
- Das Kontaktformular kommt ohne Backend aus: Es erzeugt eine `mailto:`-E-Mail im E-Mail-Programm der Besucherin/des Besuchers.
- Schriften sind selbst gehostet (Keine Google-Fonts-Übertragung).
- Animationen respektieren `prefers-reduced-motion`.
