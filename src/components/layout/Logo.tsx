import Image from "next/image";
import Link from "next/link";

export function Logo({ showSlogan = false }: { showSlogan?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex flex-col items-start"
      aria-label="Get World Digital — Innovate, Automate, Grow"
    >
      <Image
        src="/brand/gwd-logo-v3.png"
        alt="GWD — Get World Digital"
        width={856}
        height={312}
        loading="eager"
        className="h-12 w-auto object-contain brightness-110 contrast-110 drop-shadow-[0_0_16px_rgba(45,212,191,0.42)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
      />
      {showSlogan ? (
        <span className="mt-1.5 pl-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#5eead4]">
          Innovate · Automate · Grow
        </span>
      ) : null}
    </Link>
  );
}
