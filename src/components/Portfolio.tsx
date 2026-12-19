import { ArrowUpRight, Eye, Play } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TikTokIcon, YouTubeIcon } from "./icons";
import { projects, type Project } from "../content/site";

function formatViews(views: number) {
  return `${new Intl.NumberFormat("de-DE").format(views)} Views`;
}

function TagPill({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1 text-[0.68rem] font-medium tracking-[0.02em] text-mist-300">
      {label}
    </span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isYouTube = project.platform === "YouTube";
  const PlatformIcon = isYouTube ? YouTubeIcon : TikTokIcon;
  const platformName = isYouTube ? "YouTube" : "TikTok";

  return (
    <Reveal delay={index * 130} className="h-full">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} – ${isYouTube ? "YouTube-Kanal" : "TikTok-Originalclip"} öffnen (neuer Tab)`}
        className="group ff-card flex h-full flex-col overflow-hidden"
      >
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={
              isYouTube
                ? "Symbolisches, cyan-blaues Motiv einer Video-Editing-Timeline für YouTube-Content"
                : `Vorschaubild zu ${project.title}`
            }
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-cover transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/65 via-ink-950/5 to-transparent" />

          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 font-display text-[0.58rem] font-bold uppercase tracking-[0.2em] text-mist-100 backdrop-blur-md">
            <PlatformIcon className="h-3.5 w-3.5 text-cyan-400" />
            {platformName}
          </span>

          <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-cyan-500 text-ink-950 shadow-[0_12px_34px_-8px_rgba(18,196,244,0.9)] transition-transform duration-350 ease-out group-hover:scale-110">
            {isYouTube ? (
              <ArrowUpRight className="h-5 w-5" strokeWidth={2.6} />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-[0.64rem] font-bold uppercase tracking-[0.22em] text-cyan-400">
              {project.category}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-3xl font-extrabold leading-none text-white/10 transition-colors duration-300 group-hover:text-cyan-500/25"
            >
              {project.number}
            </span>
          </div>

          <h3 className="font-display text-[1.22rem] font-extrabold uppercase leading-[1.25] tracking-[-0.012em] text-mist-100 transition-colors duration-300 group-hover:text-cyan-200 sm:text-[1.34rem]">
            {project.title}
          </h3>

          {project.views !== undefined && (
            <p className="inline-flex items-center gap-2 font-display text-[0.95rem] font-extrabold tracking-[-0.01em] text-cyan-300">
              <Eye className="h-4 w-4" strokeWidth={2.4} />
              {formatViews(project.views)}
            </p>
          )}

          <p className="text-[0.93rem] leading-[1.78] text-mist-400">{project.description}</p>

          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>

          <span className="inline-flex items-center gap-2 pt-2.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] text-mist-200 transition-colors duration-300 group-hover:text-cyan-400">
            {isYouTube ? "YouTube-Kanal ansehen" : "Auf TikTok öffnen"}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Reveal>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} – hervorgehobenes Projekt, Original-Clip auf TikTok öffnen (neuer Tab)`}
        className="group ff-card ff-ring-glow mt-14 grid grid-cols-1 overflow-hidden lg:mt-16 lg:grid-cols-12"
      >
        <div className="relative overflow-hidden lg:col-span-7">
          <img
            src={project.image}
            alt={`Vorschaubild zum hervorgehobenen Projekt ${project.title}`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="aspect-[16/9] h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-ink-950/10 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink-850/30" />

          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600 px-4 py-1.5 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.22em] text-ink-950 shadow-[0_12px_34px_-10px_rgba(18,196,244,0.9)]">
            <span className="h-1.5 w-1.5 rounded-full bg-ink-950/80" />
            Projekt 01 · Featured
          </span>

          <span className="absolute bottom-5 right-5 grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-ink-950/55 text-white backdrop-blur-md transition-all duration-350 group-hover:scale-110 group-hover:border-cyan-300/70 group-hover:bg-cyan-500 group-hover:text-ink-950 sm:h-[4.4rem] sm:w-[4.4rem]">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
          </span>
        </div>

        <div className="flex flex-col justify-center gap-5 p-7 sm:p-10 lg:col-span-5 lg:p-11">
          <div className="flex flex-wrap items-center gap-3">
            <span
              aria-hidden="true"
              className="font-display text-[3.4rem] font-extrabold leading-none text-white/[0.09] transition-colors duration-300 group-hover:text-cyan-500/25"
            >
              {project.number}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-display text-[0.64rem] font-bold uppercase tracking-[0.18em] text-mist-300">
              <TikTokIcon className="h-4 w-4 text-cyan-400" />
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-[1.55rem] font-extrabold uppercase leading-[1.16] tracking-[-0.018em] text-mist-100 transition-colors duration-300 group-hover:text-cyan-200 sm:text-[1.95rem]">
            {project.title}
          </h3>

          {project.views !== undefined && (
            <p className="inline-flex items-center gap-2.5 font-display text-[1.15rem] font-extrabold tracking-[-0.015em] text-cyan-300">
              <Eye className="h-5 w-5" strokeWidth={2.4} />
              {formatViews(project.views)}
            </p>
          )}

          <p className="text-[0.98rem] leading-[1.82] text-mist-400">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>

          <span className="mt-1 inline-flex items-center gap-2.5 font-display text-[0.74rem] font-bold uppercase tracking-[0.2em] text-cyan-400">
            Clip auf TikTok ansehen
            <ArrowUpRight className="h-[1.05rem] w-[1.05rem] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

export function Portfolio() {
  const [featured, ...rest] = projects;

  return (
    <section id="portfolio" className="section-pad relative" aria-labelledby="portfolio-heading">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-[26rem] w-[70rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-cyan-700/[0.08] blur-[150px]"
      />
      <div className="ff-container">
        <SectionHeading
          index="01"
          eyebrow="Portfolio"
          title={
            <>
              Meine <span className="text-gradient-cyan">Arbeiten.</span>
            </>
          }
          description="Ausgewählte Arbeiten aus Podcast-Clipping und Shortform-Editing – plus Longform- und Shortform-Content für Paul Freerider. Die Karten führen zu den Originalclips oder direkt zum YouTube-Kanal."
        />

        <FeaturedProject project={featured} />

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i + 1} />
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-11 flex flex-wrap items-center justify-center gap-2.5 text-center text-[0.92rem] text-mist-500">
            <TikTokIcon className="h-[1.05rem] w-[1.05rem] flex-none text-cyan-500" />
            <YouTubeIcon className="h-[1.05rem] w-[1.05rem] flex-none text-cyan-500" />
            TikTok-Projekte öffnen die Originalclips; Paul Freerider führt zum Kanal. Keine Videos sind eingebettet.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
