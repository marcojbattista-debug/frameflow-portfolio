import { cn } from "../utils/cn";
import { brand } from "../content/site";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
  onClick?: () => void;
};

/**
 * FRAMEFLOW-Wortmarke — exakt nach dem übermittelten Logo:
 * FRAME in Weiß, FLOW in leuchtendem Cyan, darunter der Claim
 * „VIDEO EDITING · CONTENT · STUDIO“ mit großer Laufweite.
 * Die Marke wird als sauberes, responsives Schrift-Logo gerendert,
 * damit sie auf jedem Display gestochen scharf bleibt.
 */
export function Logo({ variant = "header", className, onClick }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${brand.name} – ${brand.claim} – Zur Startseite`}
      className={cn("group inline-flex select-none flex-col items-start leading-none", className)}
    >
      <span
        className={cn(
          "font-display font-extrabold uppercase tracking-[-0.015em] transition-transform duration-300 ease-out group-hover:scale-[1.015]",
          isFooter ? "text-[1.85rem] sm:text-[2.15rem]" : "text-[1.38rem] sm:text-[1.5rem] lg:text-[1.62rem]"
        )}
      >
        <span className="text-mist-100">FRAME</span>
        <span className="text-cyan-500 transition-colors duration-300 group-hover:text-cyan-400">FLOW</span>
      </span>
      <span
        className={cn(
          "mt-[0.5em] font-display font-medium uppercase leading-none text-mist-300/90",
          isFooter
            ? "text-[0.62rem] tracking-[0.34em] sm:text-[0.7rem] [padding-left:0.34em]"
            : "text-[0.5rem] tracking-[0.3em] sm:text-[0.55rem] lg:text-[0.58rem] [padding-left:0.3em]"
        )}
      >
        {brand.claim}
      </span>
    </a>
  );
}
