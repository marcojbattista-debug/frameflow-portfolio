/* ==========================================================================
   FRAMEFLOW — zentrale Inhaltsdatei
   Alle Texte, Links, Projekte und Leistungen lassen sich hier bearbeiten.
   Bilder liegen in `src/assets/` und werden beim Build eingebunden.
   ========================================================================== */

import project1 from "../assets/work/project-1.jpg";
import project2 from "../assets/work/project-2.jpg";
import project3 from "../assets/work/project-3.jpg";
import heroCinema from "../assets/img/hero-cinema.jpg";

export const brand = {
  name: "FRAMEFLOW",
  claim: "VIDEO EDITING · CONTENT · STUDIO",
  email: "kontakt@frameflowmedia.eu",
  domain: "frameflowmedia.eu",
  domainUrl: "https://frameflowmedia.eu",
  youtube: {
    name: "Paul Freerider",
    handle: "@freeriderPaul",
    url: "https://www.youtube.com/@freeriderPaul",
  },
} as const;

export const emailLinks = {
  plain: `mailto:${brand.email}`,
  project: `mailto:${brand.email}?subject=${encodeURIComponent(
    "Projektanfrage · FRAMEFLOW"
  )}&body=${encodeURIComponent(
    [
      "Hallo FRAMEFLOW-Team,",
      "",
      "ich möchte ein Projekt anfragen:",
      "",
      "– Name / Firma:",
      "– Projektart (Podcast Clipping / YouTube Longform / Shortform / Gaming / Sonstiges):",
      "– geplante Länge & Anzahl der Clips:",
      "– Wunschtermin:",
      "– Kurzbeschreibung:",
      "",
      "Viele Grüße",
    ].join("\n")
  )}`,
};

export type NavLink = { id: string; label: string };

export const navLinks: NavLink[] = [
  { id: "portfolio", label: "Portfolio" },
  { id: "leistungen", label: "Leistungen" },
  { id: "ueber-mich", label: "Über mich" },
  { id: "kontakt", label: "Kontakt" },
];

export const sectionIds = ["top", ...navLinks.map((l) => l.id)];

/* ---------------------------------- Hero --------------------------------- */

export const hero = {
  eyebrow: "Video Editing · Content · Studio",
  titleLine1: "FRAMEFLOW",
  titleLine2: "MEDIA",
  subtitle:
    "Dynamischer Videoschnitt für Podcasts, Creator und Social Media. Von packendem YouTube-Content bis zu kurzen Clips, die im Feed auffallen.",
  primaryCta: "Portfolio ansehen",
  secondaryCta: "Kontakt aufnehmen",
  chips: ["Podcast Clipping", "YouTube Longform", "Shortform Content"],
  cinemaImage: heroCinema,
};

/* -------------------------------- Portfolio ------------------------------ */

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  url: string;
  platform?: "TikTok" | "YouTube";
  /** Öffentliche TikTok-Aufrufe (play_count), nicht geschätzt. */
  views?: number;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Podcast Clip — „Ich pass auf“",
    category: "Podcast Clipping · TikTok",
    description:
      "Vertikaler Podcast-Ausschnitt mit fokussiertem Bildausschnitt, präzisen dynamischen Untertiteln und dichtem Timing – geschnitten für maximale Aufmerksamkeit im Feed.",
    tags: ["Podcast Clipping", "Captions", "9:16"],
    image: project1,
    url: "https://vm.tiktok.com/ZN84wAw4P/",
    views: 918242,
    featured: true,
  },
  {
    number: "02",
    title: "Podcast Clip — Multi-Layer Edit",
    category: "Shortform · TikTok / Reels",
    description:
      "Mehrschichtiger Shortform-Schnitt mit Cover-Einbindung, Titel-Overlay, klaren Captions und hohem Tempo. Aufbereitet für TikTok, Instagram Reels und YouTube Shorts.",
    tags: ["Multi-Layer", "Overlays", "Shortform"],
    image: project2,
    url: "https://vm.tiktok.com/ZN84wmFuu/",
    views: 68676,
  },
  {
    number: "03",
    title: "Podcast Clip — Talk-Moment",
    category: "Podcast Clipping · Social Media",
    description:
      "Ein emotionaler Talk-Moment, verdichtet zu einem eigenständigen Clip: saubere Schnittstruktur, betonte Untertitel und ein Rhythmus, der die Zuschauer bis zum Ende hält.",
    tags: ["Podcast", "Untertitel", "Social Cut"],
    image: project3,
    url: "https://vm.tiktok.com/ZN84wFdeD/",
    views: 17281,
  },
  {
    number: "04",
    title: "Content für Paul Freerider",
    category: "YouTube · Longform & Shortform",
    description:
      "Ich produziere Longform- und Shortform-Content für den YouTube-Kanal Paul Freerider. Die Karte führt zum Kanal; einzelne Videos werden nicht eingebettet.",
    tags: ["YouTube", "Longform", "Shortform"],
    image: heroCinema,
    url: brand.youtube.url,
    platform: "YouTube",
  },
];

/* -------------------------------- Services ------------------------------- */

export type ServiceIcon = "podcast" | "longform" | "shortform" | "gaming" | "captions";

export type Service = {
  icon: ServiceIcon;
  title: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    icon: "podcast",
    title: "Podcast Clipping",
    description: "Spannende Ausschnitte aus langen Podcast-Episoden.",
    bullets: [
      "Spannende Ausschnitte aus langen Podcast-Episoden",
      "Dynamischer Schnitt",
      "Untertitel und Texteinblendungen",
      "Aufbereitung für Social Media",
    ],
  },
  {
    icon: "longform",
    title: "YouTube Longform Editing",
    description: "Längere YouTube-Videos mit sauberem Aufbau und gutem Timing.",
    bullets: [
      "Schnitt längerer YouTube-Videos",
      "Sauberer Aufbau und gutes Timing",
      "Dynamische Übergänge",
      "Unterhaltsame und flüssige Videostruktur",
    ],
  },
  {
    icon: "shortform",
    title: "Shortform Content",
    description: "Hochformatige Social-Media-Videos für die ganzen Feeds.",
    bullets: ["TikTok", "Instagram Reels", "YouTube Shorts", "Hochformatige Social-Media-Videos"],
  },
  {
    icon: "gaming",
    title: "Gaming & Creator Content",
    description: "Highlight-Clips und dynamischer Gaming-Schnitt.",
    bullets: ["Highlight-Clips", "Dynamischer Gaming-Schnitt", "Unterhaltsame Videobearbeitung"],
  },
  {
    icon: "captions",
    title: "Untertitel & Motion-Elemente",
    description: "Dynamische Untertitel, die Botschaften sichtbar machen.",
    bullets: ["Dynamische Untertitel", "Texteinblendungen", "Visuelle Hervorhebungen"],
  },
];

/* --------------------------------- About --------------------------------- */

export const about = {
  eyebrow: "Persönlich",
  title: "Über mich.",
  paragraphs: [
    "Ich bringe vier Jahre Erfahrung im Videoschnitt mit. Angefangen hat alles mit Gaming-Videos. Inzwischen habe ich zwei Jahre Erfahrung im Podcast-Clipping.",
    "Neben eigenen Projekten schneide ich Longform- und Shortform-Content für den YouTube-Kanal Paul Freerider.",
    "Mein Fokus liegt auf dynamischem Editing, gutem Timing, Storytelling und Social-Media-Content, der die Aufmerksamkeit der Zuschauer hält.",
  ],
  focus: ["Dynamisches Editing", "Gutes Timing", "Storytelling", "Social-Media-Fokus"],
};

/* -------------------------------- Contact -------------------------------- */

export const contact = {
  eyebrow: "Kontakt",
  title: "Lass uns dein nächstes Projekt schneiden.",
  subtitle:
    "Du suchst jemanden, der deine Podcast-Folgen, YouTube-Videos oder Shortform-Clips in starken Content verwandelt? Schreib mir eine E-Mail oder starte deine Anfrage direkt hier.",
  primaryCta: "Projekt anfragen",
  emailHint: "Geschäftliche E-Mail",
  form: {
    heading: "Projektanfrage",
    intro:
      "Das Formular öffnet nach dem Ausfüllen dein E-Mail-Programm – es werden keine Daten an einen Server dieser Website gesendet.",
    nameLabel: "Dein Name",
    emailLabel: "Deine E-Mail-Adresse",
    typeLabel: "Projektart",
    messageLabel: "Deine Nachricht",
    submit: "Anfrage per E-Mail erstellen",
    types: [
      "Podcast Clipping",
      "YouTube Longform Editing",
      "Shortform Content (TikTok / Reels / Shorts)",
      "Gaming & Creator Content",
      "Untertitel & Motion-Elemente",
      "Sonstiges",
    ],
    privacyNote:
      "Hinweis: Beim Absenden wird dein E-Mail-Programm geöffnet. Die Verarbeitung deiner Angaben erfolgt erst durch den Versand der E-Mail an kontakt@frameflowmedia.eu. Mehr in der Datenschutzerklärung.",
    successTitle: "E-Mail-Programm wird geöffnet …",
    successBody:
      "Wenn sich kein Programm öffnet, schreib direkt an kontakt@frameflowmedia.eu. Deine Anfrage wurde lokal vorbereitet.",
  },
};

/* --------------------------------- Footer -------------------------------- */

export const footer = {
  tagline: "Dynamischer Videoschnitt für Podcasts, Creator und Social Media.",
  legal: [
    { id: "impressum", label: "Impressum" },
    { id: "datenschutz", label: "Datenschutz" },
  ],
};
