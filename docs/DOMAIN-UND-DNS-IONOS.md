# FRAMEFLOW unter `frameflowmedia.eu` veröffentlichen — IONOS, DNS & E-Mails

Stand der geprüften DNS-Einträge (Abfrage über DNS-over-HTTPS, Dezember 2026):

| Typ   | Name                | Wert / Daten                                              | TTL  | Zweck                          |
| ----- | ------------------- | --------------------------------------------------------- | ---- | ------------------------------ |
| MX    | `frameflowmedia.eu` | `10 mx00.ionos.de.`                                       | 3600 | IONOS Mail Basic (E-Mail)      |
| MX    | `frameflowmedia.eu` | `10 mx01.ionos.de.`                                       | 3600 | IONOS Mail Basic (E-Mail, 2.)  |
| TXT   | `frameflowmedia.eu` | `v=spf1 include:_spf-eu.ionos.com ~all`                   | 3600 | SPF für den E-Mail-Versand     |
| A     | `frameflowmedia.eu` | `217.160.0.176`                                           | 3600 | Aktuelle IONOS-Webpräsenz      |

> **Wichtig für die E-Mail-Nutzung (`kontakt@frameflowmedia.eu` über IONOS Mail Basic 1):**
> Die beiden **MX-Einträge** und den **SPF-TXT-Eintrag** unverändert lassen. Sie sind unabhängig davon,
> wo die Website gehostet wird. Wenn beim Verbinden der Website DNS-Einträge bearbeitet werden,
> dürfen **keine MX-Einträge überschrieben, gelöscht oder auf einen neuen Hoster umgestellt werden** —
> sonst empfängt und versendet die Domain keine E-Mails mehr. Auch der vorhandene SPF-Eintrag darf nicht
> durch einen zweiten SPF-Eintrag ersetzt werden (pro Domain nur ein SPF-`TXT`). Für Host-Bestätigungen
> (z. B. TXT-Verifikation) wird ein **zusätzlicher**, separat benannter TXT-Eintrag angelegt.

---

## 1. Website bauen

Im Projektverzeichnis:

```bash
npm install
npm run build
```

Ergebnis im Ordner `dist/`:

- `index.html` — die komplette Website (JS, CSS, Schriften und die meisten Bilder sind eingebettet, ca. 1,05 MB)
- `og-cover.jpg`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest`, `robots.txt`, `sitemap.xml`

## 2. Veröffentlichung — zwei Wege

### Weg A: Bei IONOS im bestehenden Webspace hochladen (liegt nahe, da die Domain schon auf IONOS zeigt)

Die Domain zeigt aktuell auf eine IONOS-Umgebung (`217.160.0.176`, Apache, „X-WS-Origin: available“ —
dort liegt nach aktuellem Stand eine leere IONOS-Baukasten-/Platzhalter-Seite ohne FRAMEFLOW-Inhalte).

1. Im IONOS-Control-Center prüfen, welches Produkt zur Domain gehört (Webhosting-/Paket mit SFTP-Zugang
   oder der Website-Baukasten). Ein klassischer Website-Baukasten kann diesen React-Build **nicht** direkt
   aufnehmen; dann entweder auf ein IONOS-Webhosting-Paket (mit SFTP/Dateizugriff) wechseln oder Weg B nutzen.
2. `dist/`-Inhalte per **SFTP/FTP** (z. B. FileZilla) oder über den IONOS-Dateimanager in das Webroot des
   der Domain zugeordneten Verzeichnisses hochladen (häufig `htdocs` oder das Domain-Verzeichnis;
   maßgeblich ist die IONOS-Einrichtung der Domain). Die `index.html` muss direkt im Webroot liegen.
3. Im IONOS-Control-Center ein **SSL-Zertifikat (Let’s Encrypt / IONOS SSL)** für `frameflowmedia.eu` und
   `www.frameflowmedia.eu` aktivieren und die erzwungene HTTPS-Weiterleitung einschalten.
4. Die bestehenden **DNS-Einträge (A `@` → 217.160.0.176, MX, TXT/SPF)** bleiben dabei unverändert.

Hinweis: Vor dem Ersetzen der aktuellen Live-Seite kann der alte Stand im IONOS-Baukasten/Control-Center
gesichert oder exportiert werden.

### Weg B: Static Hosting (empfohlen für diesen Build: schnell, kostenlos, gute HTTPS/CDN)

z. B. **Cloudflare Pages, Netlify, Vercel oder GitHub Pages**.

1. Repository/Ordner mit dem Projekt verbinden; Build-Befehl `npm run build`, Ausgabe-Verzeichnis `dist`.
   Alternativ einfach den Inhalt von `dist/` als statische Seite hochladen (drag & drop / `wrangler pages deploy dist` etc.).
2. In der Domain-Verwaltung des Hosters `frameflowmedia.eu` (und `www`) als eigene Domain hinzufügen.
3. **Nur die Website-Datensätze bei IONOS anpassen** (im IONOS-DNS-Center):
   - für den Root-Record `@` den **A-/AAAA-Eintrag** auf die vom Hoster genannten Werte setzen
     (oder als `CNAME`/ANAME laut Hoster-Anleitung),
   - für `www` einen **CNAME** auf den Hoster-Zielhost setzen.
   - Die **MX-Einträge (`mx00.ionos.de`, `mx01.ionos.de`, Priorität 10) und den SPF-TXT unverändert lassen.**
   - Verifikations-TXT-Einträge des Hosters als **neue separate TXT-Einträge** anlegen, nicht den SPF-Eintrag ändern.
4. Beim Hoster HTTPS/Zertifikat und „www → nicht-www“ bzw. umgekehrt wie gewünscht aktivieren.

DNS-Änderungen können bis zu 24 Stunden dauern (die hier genutzten TTLs liegen bei 3600 s).

## 3. Nach dem Live-Gang prüfen

- [ ] `https://frameflowmedia.eu` öffnet die FRAMEFLOW-Website (und `http://` leitet auf HTTPS).
- [ ] `https://frameflowmedia.eu/og-cover.jpg` ist erreichbar (Vorschaubild für geteilte Links).
- [ ] E-Mail-Link öffnet `mailto:kontakt@frameflowmedia.eu`; eine Test-Mail an die Adresse kommt an
      (bestätigt die unveränderten MX-Einträge).
- [ ] Die drei Portfolio-Karten öffnen die TikTok-Originale in neuen Tabs; der Referenz-Button öffnet
      `https://www.youtube.com/@freeriderPaul`.
- [ ] Impressum (`#impressum`) und Datenschutz (`#datenschutz`) mit echten Angaben befüllt und geprüft.
- [ ] In der Google Search Console / Bing Webmaster die Domain verifizieren und `https://frameflowmedia.eu/sitemap.xml` einreichen.

## 4. E-Mail-Konfiguration bei IONOS (Referenz)

Die E-Mail-Postfächer werden über IONOS Mail Basic 1 verwaltet (Webmail / IMAP/SMTP von IONOS).
Die Website versendet **keine** E-Mails selbst; das Kontaktformular erzeugt nur eine `mailto:`-Nachricht
im E-Mail-Programm der visitierenden Person. Dadurch sind keine SMTP-Zugangsdaten im Build hinterlegt.
