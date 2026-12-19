import { ArrowLeft, FileWarning, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { brand } from "../content/site";

type LegalDoc = "impressum" | "datenschutz";

const content: Record<
  LegalDoc,
  { eyebrow: string; title: string; notice: string; sections: { heading: string; body: React.ReactNode }[] }
> = {
  impressum: {
    eyebrow: "Rechtliches",
    title: "Impressum",
    notice:
      "Dieses Impressum ist ein technischer Platzhalter und enthält keine erfundenen Personen- oder Unternehmensangaben. Bitte ergänze vor der Veröffentlichung die vollständigen, für deinen Auftritt zutreffenden Pflichtangaben – idealerweise über einen Impressum-Generator deines Hosting-Anbieters oder anwaltliche Beratung.",
    sections: [
      {
        heading: "Angaben gemäß § 5 TMG",
        body: (
          <>
            <p>[Vor- und Nachname bzw. Name des Unternehmens / Einzelunternehmens]</p>
            <p>Markenauftritt: FRAMEFLOW</p>
            <p>[Straße und Hausnummer]</p>
            <p>[Postleitzahl und Ort, Land]</p>
          </>
        ),
      },
      {
        heading: "Kontakt",
        body: (
          <>
            <p>
              E-Mail:{" "}
              <a className="text-cyan-300 underline decoration-cyan-500/50 underline-offset-2 hover:text-cyan-200" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </p>
            <p>[Telefonnummer – optional, aber für schnelle Erreichbarkeit empfohlen]</p>
          </>
        ),
      },
      {
        heading: "Umsatzsteuer-ID",
        body: <p>[Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG, falls vorhanden bzw. umsatzsteuerpflichtig]</p>,
      },
      {
        heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        body: (
          <>
            <p>[Name der verantwortlichen Person]</p>
            <p>[Anschrift wie oben]</p>
          </>
        ),
      },
      {
        heading: "EU-Streitschlichtung",
        body: (
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
            <a
              className="text-cyan-300 underline decoration-cyan-500/50 underline-offset-2 hover:text-cyan-200"
              href="https://ec.europa.eu/consumers/odr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
            . [Ob und unter welcher E-Mail-Adresse du an Streitbeilegungsverfahren teilnimmst, bitte ergänzen.]
          </p>
        ),
      },
      {
        heading: "Haftung für Inhalte und Links",
        body: (
          <p>
            [Platzhalter für die Haftungshinweise nach den allgemeinen Vorschriften (insbesondere §§ 7–10 TMG) sowie
            für die Haftung für externe Links. Diese Texte sollten über einen aktuellen Impressum-Generator oder
            rechtliche Beratung ergänzt werden.]
          </p>
        ),
      },
      {
        heading: "Urheberrecht",
        body: (
          <p>
            [Platzhalter: Hinweis zum Urheberrecht an den von FRAMEFLOW erstellten Videos, Schnitten, Grafiken und
            Texten sowie zu den Rechten an gezeigten Drittinhalten.]
          </p>
        ),
      },
    ],
  },

  datenschutz: {
    eyebrow: "Rechtliches",
    title: "Datenschutzerklärung",
    notice:
      "Diese Datenschutzerklärung ist ein technischer Platzhalter und beschreibt die hier umgesetzte, datensparsame Technik. Personenbezogene Pflichtangaben (verantwortliche Stelle, Hosting-Details, Fristen, Aufsichtsbehörde) müssen vor dem Live-Gang ergänzt werden.",
    sections: [
      {
        heading: "1. Verantwortlicher",
        body: (
          <>
            <p>[Vor- und Nachname bzw. Unternehmensname]</p>
            <p>[Straße, Hausnummer, PLZ, Ort, Land]</p>
            <p>
              E-Mail:{" "}
              <a className="text-cyan-300 underline decoration-cyan-500/50 underline-offset-2 hover:text-cyan-200" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </p>
          </>
        ),
      },
      {
        heading: "2. Hosting und Bereitstellung der Website",
        body: (
          <>
            <p>
              Diese Website ist eine statische Website und wird über [Hosting-Anbieter / Bereitstellungsweg, z. B.
              IONOS-Webspace per SFTP-Upload oder einen Static-Hosting-Dienst] unter{" "}
              <span className="text-mist-200">{brand.domain}</span> bereitgestellt.
            </p>
            <p>
              Beim Aufruf verarbeitet der Hosting-Provider in der Regel Server-Logdaten (z. B. gekürzte IP-Adresse,
              Datum und Uhrzeit, aufgerufene URL, Referrer, Browsertyp und Betriebssystem). [Konkrete
              Verarbeitungszwecke, Rechtsgrundlage (Art. 6 Abs. 1 lit. f DSGVO), Speicherdauer und ein
              Auftragsverarbeitungsvertrag (AVV) bitte ergänzen.]
            </p>
          </>
        ),
      },
      {
        heading: "3. Kontaktaufnahme per E-Mail",
        body: (
          <p>
            Wenn du uns per E-Mail an{" "}
            <a className="text-cyan-300 underline decoration-cyan-500/50 underline-offset-2 hover:text-cyan-200" href={`mailto:${brand.email}`}>
              {brand.email}
            </a>{" "}
            kontaktierst, werden die von dir übermittelten Daten (Name, E-Mail-Adresse, Inhalt) zur Bearbeitung deiner
            Anfrage verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO. [Speicherdauer und weitere
            Empfänger bitte ergänzen.]
          </p>
        ),
      },
      {
        heading: "4. Kontaktformular funktioniert per E-Mail (mailto)",
        body: (
          <p>
            Das Kontaktformular dieser Website übermittelt keine Daten an einen Server der Website und speichert keine
            Eingaben in einer Datenbank. Beim Absenden wird ausschließlich dein eigenes E-Mail-Programm mit einer
            vorbefüllten Nachricht geöffnet (<span className="text-mist-200">mailto:</span>). Erst wenn du diese
            E-Mail selbst versendest, werden deine Angaben an {brand.email} übertragen.
          </p>
        ),
      },
      {
        heading: "5. Externe Inhalte: TikTok und YouTube",
        body: (
          <>
            <p>
              Der Portfolio-Bereich verlinkt auf drei Clips bei TikTok (vm.tiktok.com / tiktok.com) sowie auf den
              YouTube-Kanal „Paul Freerider“ (youtube.com) für Longform- und Shortform-Content.
            </p>
            <p>
              Diese Website bindet keine TikTok- oder YouTube-Videos bzw. -Player ein und setzt keine
              Drittanbieter-Cookies oder Tracking-Pixel dieser Plattformen. Die Vorschaubilder der TikTok-Clips wurden
              lokal in die Website übernommen. Erst beim Anklicken der Links verlässt du {brand.domain}; ab diesem
              Zeitpunkt gelten die Datenschutzbestimmungen von TikTok bzw. YouTube/Google.
            </p>
          </>
        ),
      },
      {
        heading: "6. Lokale Schriftarten, Cookies und Analyse",
        body: (
          <>
            <p>
              Die Schriftarten werden lokal über die Website ausgeliefert (Self-Hosting) – es erfolgt keine Verbindung
              zu Google Fonts oder anderen externen Font-Diensten.
            </p>
            <p>
              Diese Website setzt keine Cookies für Analyse- oder Werbezwecke und verwendet keinen
              Reichweiten-Messdienst. [Falls zukünftig Analyse-, Marketing- oder Embedding-Dienste eingebunden werden,
              muss diese Erklärung angepasst und gegebenenfalls eine Einwilligungslösung ergänzt werden.]
            </p>
          </>
        ),
      },
      {
        heading: "7. Deine Rechte",
        body: (
          <p>
            Du hast nach der DSGVO insbesondere Rechte auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art.
            17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch (Art. 21) sowie
            Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77). [Die für dich zuständige
            Aufsichtsbehörde bitte ergänzen.]
          </p>
        ),
      },
      {
        heading: "8. Aktualität",
        body: <p>[Stand der Datenschutzerklärung: Datum eintragen, z. B. nach dem finalen Hosting-Setup.]</p>,
      },
    ],
  },
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const data = content[doc];

  return (
    <main id="main" className="relative min-h-[70vh] pt-[calc(var(--ff-nav-h)+3.5rem)]">
      <div className="bg-grid-faint pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26rem]" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-[22rem] w-[52rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-cyan-700/[0.1] blur-[140px]"
      />

      <article className="ff-container max-w-4xl pb-24">
        <Reveal>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-mist-200 transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Zurück zur Startseite
          </a>
        </Reveal>

        <Reveal delay={90}>
          <p className="ff-eyebrow mt-9">{data.eyebrow}</p>
          <h1 className="mt-5 text-[clamp(2.3rem,6vw,3.8rem)] font-extrabold uppercase leading-[1.04] tracking-[-0.025em] text-white">
            {data.title}
          </h1>
        </Reveal>

        <Reveal delay={170}>
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.08] p-5 sm:p-6">
            <FileWarning className="mt-0.5 h-6 w-6 flex-none text-cyan-300" />
            <p className="text-[0.92rem] leading-[1.75] text-mist-200">{data.notice}</p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          {data.sections.map((section, i) => (
            <Reveal key={section.heading} delay={Math.min(i * 60, 240)}>
              <section>
                <h2 className="font-display text-[1.28rem] font-extrabold uppercase tracking-[-0.012em] text-cyan-300">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-2.5 text-[0.98rem] leading-[1.82] text-mist-400 [&_p]:m-0">
                  {section.body}
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-cyan-500/[0.15] text-cyan-400">
                <Mail className="h-5 w-5" />
              </span>
              <p className="text-[0.95rem] text-mist-300">
                Du hast Fragen zum Datenschutz oder zum Projekt?
                <a href={`mailto:${brand.email}`} className="ml-1 font-semibold text-cyan-300 hover:text-cyan-200">
                  {brand.email}
                </a>
              </p>
            </div>
            <a href="#kontakt" className="btn btn-primary btn-sm flex-none">
              Projekt anfragen
            </a>
          </div>
        </Reveal>
      </article>
    </main>
  );
}
