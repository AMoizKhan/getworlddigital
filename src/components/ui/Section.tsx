import { type ReactNode } from "react";
import { Container } from "./Container";

type SectionTone = "white" | "tinted" | "gradient" | "dark" | "light";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
};

/**
 * Unified dark AI Automation section shell — transparent over the global cosmic
 * Teal -> Deep Space Blue -> Space Indigo -> Midnight Violet -> Deep Purple canvas
 * so the entire website shares one seamless, uninterrupted background.
 */
export function Section({
  id,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
  children,
  className = "",
}: SectionProps) {
  const isCentered = align === "center";

  return (
    <section
      id={id}
      className={`relative bg-transparent py-18 text-slate-100 sm:py-22 ${className}`}
    >
      <Container>
        <div
          className={`mb-12 ${
            isCentered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"
          }`}
        >
          {eyebrow ? (
            <span className="inline-flex items-center rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#38bdf8] backdrop-blur-sm">
              {eyebrow}
            </span>
          ) : null}
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}{" "}
            {highlight ? (
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                {highlight}
              </span>
            ) : null}
          </h2>
          {subtitle ? (
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
