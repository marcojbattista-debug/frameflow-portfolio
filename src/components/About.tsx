import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { about } from "../content/site";

export function About() {
  return (
    <section id="ueber-mich" className="section-pad relative overflow-hidden" aria-labelledby="about-heading">
      <div
        aria-hidden="true"
        className="absolute -right-48 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-cyan-600/[0.09] blur-[140px]"
      />

      <div className="ff-container">
        <div className="max-w-4xl">
          <SectionHeading
            index="03"
            eyebrow={about.eyebrow}
            title={<span className="text-mist-100">{about.title}</span>}
          />

          <div className="mt-8 max-w-3xl space-y-5">
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={120 + i * 90}>
                <p
                  className={
                    i === about.paragraphs.length - 1
                      ? "border-l-2 border-cyan-500/70 pl-5 text-[1.04rem] font-medium leading-[1.85] text-mist-100"
                      : "text-[1.02rem] leading-[1.85] text-mist-400"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={380}>
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Mein Editing-Fokus">
              {about.focus.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.78rem] font-medium text-mist-200 transition-colors duration-300 hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-cyan-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}