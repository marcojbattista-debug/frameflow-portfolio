import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { brand, emailLinks, navLinks } from "../content/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { cn } from "../utils/cn";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = requestAnimationFrame(() => {
        const el = document.documentElement;
        const max = el.scrollHeight - el.clientHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent" aria-hidden="true">
      <div
        className="h-full origin-left bg-gradient-to-r from-cyan-700 via-cyan-500 to-cyan-300 shadow-[0_0_14px_rgba(18,196,244,0.85)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <ScrollProgress />

      <div
        className={cn(
          "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled || open
            ? "border-b border-white/[0.07] bg-ink-900/85 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent"
        )}
      >
        <div className="ff-container flex h-[var(--ff-nav-h)] items-center justify-between gap-4">
          <Logo onClick={() => setOpen(false)} />

          {/* Desktop navigation */}
          <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "link-underline rounded-full px-3.5 py-2 font-display text-[0.74rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 xl:px-4",
                    isActive ? "text-cyan-400" : "text-mist-300 hover:text-white"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#kontakt" className="btn btn-primary btn-sm hidden md:inline-flex">
              Projekt anfragen
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-mist-100 backdrop-blur transition hover:border-cyan-400/50 hover:text-cyan-300 lg:hidden"
            >
              <span className="relative block h-5 w-5">
                <Menu
                  className={cn(
                    "absolute inset-0 h-5 w-5 transition-all duration-300",
                    open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                  )}
                />
                <X
                  className={cn(
                    "absolute inset-0 h-5 w-5 transition-all duration-300",
                    open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        inert={!open}
        className={cn(
          "fixed inset-0 top-[var(--ff-nav-h)] z-40 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          onClick={() => setOpen(false)}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-ink-950/82 backdrop-blur-md transition-opacity duration-400",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 overflow-y-auto border-t border-white/[0.07] bg-gradient-to-b from-ink-900/98 to-ink-950 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"
          )}
        >
          <nav aria-label="Mobile Navigation" className="ff-container flex flex-col gap-1 py-8">
            {navLinks.map((link, i) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "group flex items-center gap-4 border-b border-white/[0.06] py-4 transition-all duration-500",
                    open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  )}
                  style={{ transitionDelay: open ? `${90 + i * 55}ms` : "0ms" }}
                >
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-cyan-500/90">
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "font-display text-[1.7rem] font-extrabold uppercase leading-none tracking-[-0.01em] transition-colors",
                      isActive ? "text-cyan-400" : "text-mist-100 group-hover:text-cyan-300"
                    )}
                  >
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className={cn(
                      "ml-auto h-6 w-6 flex-none text-mist-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400",
                      isActive && "text-cyan-400"
                    )}
                  />
                </a>
              );
            })}

            <div
              className={cn(
                "mt-7 flex flex-col gap-4 transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
              style={{ transitionDelay: open ? "420ms" : "0ms" }}
            >
              <a href="#kontakt" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Projekt anfragen
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
              <a
                href={emailLinks.plain}
                className="flex items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-mist-200 transition hover:border-cyan-400/40 hover:text-white"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                {brand.email}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
