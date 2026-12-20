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
      "Pflichtangaben gemäß § 5 DDG.",
    sections: [
      {
        heading: "Angaben gemäß § 5 DDG",
        body: (
          <>
            <p>Hannes Leonardo Caspar Battista</p>
            <p>Markenauftritt: FRAMEFLOW</p>
            <p>Lanzelhohl 31</p>
            <p>55128 Mainz, Deutschland</p>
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
            <p>Hannes Leonardo Caspar Battista</p>
            <p>Lanzelhohl 31, 55128 Mainz</p>
          </>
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
      "Kurze Übersicht zum Umgang mit Daten auf dieser Website.",
        sections: [
      {
        heading: "Datenschutz",
        body: (
          <>
            <p>Diese Website wird bei GitHub Pages gehostet. Beim Aufruf der Seite verarbeitet der Hostingdienst technisch notwendige Daten wie die IP-Adresse und den Zeitpunkt des Zugriffs in Server-Logdateien.</p>
            <p>Diese Website setzt keine Cookies und kein Tracking-Werkzeug ein.</p>
            <p>Wenn du uns per E-Mail an kontakt@frameflowmedia.eu schreibst, verarbeiten wir die Angaben aus deiner Nachricht nur zur Beantwortung deiner Anfrage.</p>
          </>
        ),
      },
    {
        heading: "1. Verantwortlicher",
        body: (
          <>
            <p>Hannes Leonardo Caspar Battista</p>
            <p>Lanzelhohl 31, 55128 Mainz</p>
            <p>
              E-Mail:{"kontakt@frameflowmedia.eu"}
              <a className="text-cyan-300 underline decoration-cyan-500/50 underline-offset-2 hover:text-cyan-200" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </p>
          </>
        ),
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
