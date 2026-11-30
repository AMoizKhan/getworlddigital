import { type ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tone?: "light" | "dark";
};

export function Card({
  children,
  className = "",
  interactive = true,
  tone = "dark",
}: CardProps) {
  const isLight = tone === "light";

  const surfaceClasses = isLight
    ? "border-[#144552]/15 bg-white text-[#212f45] shadow-sm shadow-black/15"
    : "border-[#144552]/80 bg-[#1a263b]/80 text-slate-100 shadow-lg shadow-black/25 backdrop-blur-md";

  const interactiveClasses = interactive
    ? isLight
      ? "transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#006466]/50 hover:shadow-xl hover:shadow-[#006466]/15"
      : "transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#006466] hover:bg-[#232a44]/90 hover:shadow-2xl hover:shadow-[#006466]/20"
    : "";

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-6 ${surfaceClasses} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}
