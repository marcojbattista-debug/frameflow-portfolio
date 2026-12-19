import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { TikTokIcon, YouTubeIcon } from "./icons";
import { brand, emailLinks, footer, navLinks, projects, services } from "../content/site";

const linkClass =
  "link-underline inline-flex w-fit items-center gap-1.5 text-[0.92rem] leading-relaxed text-mist-400 transition-colors duration-300 hover:text-cyan-300";

const headingClass =
  "font-display text-[0.7rem] font-extrabold uppercase tracking-[0.28em] text-mist-100";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-950" aria-label="Fußbereich">
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-72 w-[52rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-cyan-700/[0.1] blur-[130px]"
      />

      <div className="ff-container relative py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.72fr_1.05fr_1fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Logo variant="footer" />
            <p className="mt-6 max-w-sm text-[0.94rem] leading-[1.78] text-mist-400">{footer.tagline}</p>
            <a href={emailLinks.plain} className="mt-6 inline-flex items-center gap-2.5 text-[0.98rem] font-semibold text-mist-100 transition-colors hover:text-cyan-300">
              <Mail className="h-[1.05rem] w-[1.05rem] flex-none text-cyan-400" />
              {brand.email}
            </a>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={brand.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube-Kanal von Paul Freerider in einem neuen Tab öffnen"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <YouTubeIcon className="h-5 w-5" />
              </a>
              <a
                href={projects[0]?.url ?? "#portfolio"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FRAMEFLOW Arbeit auf TikTok ansehen (neuer Tab)"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <TikTokIcon className="h-[1.15rem] w-[1.15rem]" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer-Navigation">
            <h3 className={headingClass}>Navigation</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Leistungen im Footer">
            <h3 className={headingClass}>Leistungen</h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <a href="#leistungen" className={linkClass}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & legal */}
          <nav aria-label="Kontakt und Rechtliches">
            <h3 className={headingClass}>Kontakt &amp; Recht</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={emailLinks.project} className={`${linkClass} font-semibold text-cyan-300 hover:text-cyan-200`}>
                  Projekt anfragen
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} />
                </a>
              </li>
              <li>
                <a href={emailLinks.plain} className={linkClass}>
                  {brand.email}
                </a>
              </li>
              {footer.legal.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center">
          <p className="text-[0.82rem] leading-relaxed text-mist-500">
            © {year} {brand.name} · {brand.domain}. Alle Rechte vorbehalten.
          </p>
          <p className="font-display text-[0.6rem] font-bold uppercase tracking-[0.3em] text-mist-600">
            Video Editing · Content · Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
