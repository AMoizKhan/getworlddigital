import Image from "next/image";
import Link from "next/link";

export function Logo({ showSlogan = true }: { showSlogan?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 sm:gap-3"
      aria-label="Get World Digital — Innovate, Automate, Grow"
    >
      <div className="relative h-11 w-11 shrink-0 sm:h-12 sm:w-12">
        <Image
          src="/brand/gwd-globe-emblem.png"
          alt="Get World Digital globe emblem"
          fill
          loading="eager"
          sizes="48px"
          className="object-contain drop-shadow-[0_0_14px_rgba(14,165,233,0.55)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight sm:text-[1.3rem]">
          <span className="bg-gradient-to-b from-white via-slate-100 to-sky-200 bg-clip-text text-transparent">
            Get World{" "}
          </span>
          <span className="bg-gradient-to-r from-[#4ade80] via-[#22c55e] to-[#39e75f] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(34,197,94,0.35)]">
            Digital
          </span>
        </span>

        {showSlogan ? (
          <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.17em] text-[#38bdf8] sm:text-[10px]">
            Innovate · Automate · Grow
          </span>
        ) : null}
      </div>
    </Link>
  );
}
