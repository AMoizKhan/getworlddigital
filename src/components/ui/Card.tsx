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
    ? "border-[#12355b]/15 bg-white text-[#091a30] shadow-sm shadow-black/15"
    : "border-[#12355b]/80 bg-[#081629]/80 text-slate-100 shadow-lg shadow-black/25 backdrop-blur-md";

  const interactiveClasses = interactive
    ? isLight
      ? "transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0284c7]/50 hover:shadow-xl hover:shadow-[#0284c7]/15"
      : "transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0284c7] hover:bg-[#0d223e]/90 hover:shadow-2xl hover:shadow-[#0284c7]/20"
    : "";

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-6 ${surfaceClasses} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}
