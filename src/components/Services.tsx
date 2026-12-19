import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Captions,
  Gamepad2,
  Mic,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { services, type ServiceIcon } from "../content/site";

const iconMap: Record<ServiceIcon, LucideIcon> = {
  podcast: Mic,
  longform: Clapperboard,
  shortform: Smartphone,
  gaming: Gamepad2,
  captions: Captions,
};

export function Services() {
  return (
    <section
      id="leistungen"
      className="section-pad relative border-t border-white/[0.05] bg-ink-950/40"
      aria-labelledby="services-heading"
    >
      <div className="bg-dots-faint pointer-events-none absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/3 -z-10 h-[24rem] w-[24rem] rounded-full bg-cyan-700/[0.09] blur-[130px]"
      />

      <div className="ff-container relative">
        <SectionHeading
          index="02"
          eyebrow="Leistungen"
          title={
            <>
              Fünf Formate – <span className="text-gradient-cyan">ein klarer Schnitt.</span>
            </>
          }
          description="Vom langen Podcast bis zum fertigen 9:16-Clip: Diese Leistungen bilden meine bisherige Erfahrung ab. Klar beschrieben, ohne leere Versprechen."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal
                key={service.title}
                delay={(i % 3) * 110}
                className={`h-full ${i < 3 ? "lg:col-span-2" : "sm:col-span-1 lg:col-span-3"}`}
              >
                <article className="group ff-card flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-[3.4rem] w-[3.4rem] flex-none place-items-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.17] to-cyan-600/[0.05] text-cyan-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] transition-all duration-400 group-hover:border-cyan-400/45 group-hover:text-cyan-300 group-hover:shadow-[0_0_34px_-6px_rgba(18,196,244,0.65)]">
                      <Icon className="h-6 w-6" strokeWidth={1.9} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-[2.6rem] font-extrabold leading-none text-white/[0.06] transition-colors duration-400 group-hover:text-cyan-500/[0.22]"
                    >
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.24rem] font-extrabold uppercase leading-[1.22] tracking-[-0.012em] text-mist-100">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[0.93rem] leading-[1.7] text-mist-400">{service.description}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[0.9rem] leading-[1.55] text-mist-300">
                        <span className="mt-[2px] grid h-[1.15rem] w-[1.15rem] flex-none place-items-center rounded-full bg-cyan-500/[0.16] text-cyan-400">
                          <Check className="h-3 w-3" strokeWidth={3.2} />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="relative mt-14 overflow-hidden rounded-[1.6rem] border border-cyan-400/[0.22] bg-gradient-to-r from-ink-800 via-ink-850 to-ink-800 p-8 shadow-card sm:p-10 lg:mt-16">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/[0.16] blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="bg-grid-faint absolute inset-0 opacity-60"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="font-display text-[1.35rem] font-extrabold uppercase leading-[1.2] tracking-[-0.015em] text-white sm:text-[1.6rem]">
                  Dein Format ist nicht dabei?
                </h3>
                <p className="mt-2.5 text-[0.96rem] leading-[1.7] text-mist-300">
                  Kein Problem: Schreib mir kurz, was du vorhast – wir finden den passenden Schnitt für deinen Content.
                </p>
              </div>
              <a href="#kontakt" className="btn btn-primary flex-none">
                Individuelle Anfrage
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
