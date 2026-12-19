import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { LegalPage } from "./components/LegalPage";

type Route = "home" | "impressum" | "datenschutz";

function routeFromHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  if (raw === "impressum") return "impressum";
  if (raw === "datenschutz") return "datenschutz";
  return "home";
}

export default function App() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? "home" : routeFromHash()
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = routeFromHash();
      setRoute(next);

      if (next !== "home") {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" as ScrollBehavior });
        return;
      }

      const id = window.location.hash.replace(/^#/, "");
      requestAnimationFrame(() => {
        if (id && id !== "top") {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        window.scrollTo({ top: 0, left: 0, behavior: id === "top" ? "smooth" : "auto" });
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (route !== "home") window.scrollTo(0, 0);
  }, [route]);

  return (
    <div className="ff-noise relative min-h-screen overflow-x-clip bg-ink-900">
      <a
        href="#portfolio"
        className="sr-only z-[100] rounded-full bg-cyan-500 px-5 py-3 font-display text-[0.72rem] font-bold uppercase tracking-[0.2em] text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Zum Inhalt springen
      </a>

      <Header />

      {route === "home" ? (
        <main id="main">
          <Hero />
          <Portfolio />
          <Services />
          <About />
          <Contact />
        </main>
      ) : (
        <LegalPage doc={route} />
      )}

      <Footer />
    </div>
  );
}
