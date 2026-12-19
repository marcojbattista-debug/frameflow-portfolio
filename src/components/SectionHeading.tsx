import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  index?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  index,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <Reveal>
        <div className={cn("flex items-center gap-4", centered && "justify-center")}>
          {index && (
            <span className="font-display text-xs font-bold tracking-[0.32em] text-cyan-500/80">
              {index}
            </span>
          )}
          <span className={cn("ff-eyebrow", centered && "is-centered")}>{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="mt-5 text-[clamp(1.95rem,4.4vw,3.15rem)] font-extrabold uppercase leading-[1.06] tracking-[-0.022em]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={170}>
          <p className={cn("mt-5 text-[1rem] leading-[1.82] text-mist-400 sm:text-[1.06rem]", centered && "mx-auto")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
