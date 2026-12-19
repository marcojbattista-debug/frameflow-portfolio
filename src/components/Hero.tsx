import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { hero } from "../content/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pb-16 pt-[calc(var(--ff-nav-h)+3rem)]"
      aria-label="Einstieg"
    >
      {/* Clean background — no photo, just soft light */}
      <div className="absolute inset-0 -z-20 bg-ink-900" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-12rem] -z-10 h-[30rem] w-[52rem] max-w-[130vw] -translate-x-1/2 rounded-full bg-cyan-500/[0.13] blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-14rem] left-1/2 -z-10 h-[24rem] w-[44rem] max-w-[130vw] -translate-x-1/2 rounded-full bg-cyan-700/[0.10] blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 mx-auto h-px w-[min(72rem,88vw)] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
      />

      <div className="ff-container flex w-full flex-col items-center text-center">
        <div className="flex w-full max-w-5xl flex-col items-center">
          {/* Eyebrow — minimal, no pill */}
          <Reveal>
            <p className="flex items-center justify-center gap-4 font-display text-[0.68rem] font-bold uppercase tracking-[0.42em] text-cyan-300/90 sm:text-[0.74rem]">
              <span
                aria-hidden="true"
                className="hidden h-px w-12 bg-gradient-to-r from-transparent to-cyan-400/70 sm:block"
              />
              <span className="[padding-left:0.42em]">{hero.eyebrow}</span>
              <span
                aria-hidden="true"
                className="hidden h-px w-12 bg-gradient-to-l from-transparent to-cyan-400/70 sm:block"
              />
            </p>
          </Reveal>

          {/* Headline — oversized, clean */}
          <Reveal delay={110}>
            <h1 className="mt-8 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.035em] [overflow-wrap:break-word]">
              <span className="block text-[clamp(3.4rem,13vw,10.5rem)] text-mist-100">
                FRAME<span className="text-gradient-cyan">FLOW</span>
              </span>
              <span
                aria-hidden="false"
                className="mt-2 block text-transparent text-[clamp(3.4rem,13vw,10.5rem)]"
                style={{
                  WebkitTextStrokeWidth: "clamp(1px, 0.19vw, 2px)",
                  WebkitTextStrokeColor: "rgba(230, 238, 251, 0.65)",
                  letterSpacing: "0.14em",
                  paddingLeft: "0.14em",
                }}
              >
                MEDIA
              </span>
            </h1>
          </Reveal>

          {/* Thin divider */}
          <Reveal delay={180}>
            <div aria-hidden="true" className="mt-9 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-white/15" />
              <span className="h-1.5 w-1.5 rotate-45 bg-cyan-400 shadow-[0_0_12px_#12C4F4]" />
              <span className="h-px w-16 bg-white/15" />
            </div>
          </Reveal>

          <Reveal delay={220}>
            <p className="mx-auto mt-7 max-w-xl text-balance text-[1.05rem] font-light leading-[1.8] text-mist-300 sm:text-[1.2rem]">
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a href="#portfolio" className="btn btn-primary px-10 py-4 text-[0.82rem]">
                {hero.primaryCta}
                <ArrowRight className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.6} />
              </a>
              <a href="#kontakt" className="btn btn-ghost px-10 py-4 text-[0.82rem]">
                {hero.secondaryCta}
                <ArrowUpRight className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.4} />
              </a>
            </div>
          </Reveal>

          {/* Meta — single quiet line */}
          <Reveal delay={380}>
            <p className="mt-14 font-display text-[0.64rem] font-bold uppercase leading-loose tracking-[0.3em] text-mist-500 sm:text-[0.68rem]">
              {hero.chips.map((chip, i) => (
                <span key={chip} className="whitespace-nowrap">
                  {i > 0 && (
                    <span aria-hidden="true" className="mx-4 text-cyan-500/70">
                      ·
                    </span>
                  )}
                  {chip}
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 sm:flex"
      >
        <span className="font-display text-[0.58rem] font-bold uppercase tracking-[0.34em] text-mist-600 [padding-left:0.34em]">
          Scroll
        </span>
        <span className="block h-9 w-px overflow-hidden bg-white/10">
          <span className="shimmer-line block h-full w-full" />
        </span>
      </div>
    </section>
  );
}
