import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Container } from "@/components/ui";
import { HeroTypingText } from "./HeroTypingText";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-transparent font-sans">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_1.08fr] lg:gap-6">
          {/* Copy */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#006466]/65 bg-[#006466]/25 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#5eead4] backdrop-blur-sm sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#2dd4bf]" />
              Innovate · Automate · Grow
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              <span className="block">Automate Smarter.</span>
              <HeroTypingText />
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Get World Digital engineers custom AI chatbots, voice
              receptionists, CRM workflows, and mobile applications that turn
              manual busywork into 24/7 revenue growth.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#006466] via-[#0b525b] to-[#4d194d] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#006466]/35 ring-1 ring-white/15 transition hover:from-[#065a60] hover:to-[#3e1f47]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#144552] bg-[#1a263b]/80 py-2 pl-2 pr-6 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#2dd4bf]/60 hover:bg-[#272640]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#006466] bg-[#006466]/35 text-[#5eead4]">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
                Talk to Our Team
              </Link>
            </div>
          </div>

          {/* Transparent Dark AI Automation Command Center Visual */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-gradient-to-tr from-[#006466]/35 via-[#272640]/15 to-[#4d194d]/40 blur-3xl"
            />
            <Image
              src="/home/hero-ai-dashboard.png"
              alt="Get World Digital AI Automation Command Center displaying live chatbots, voice agents, and CRM pipelines"
              width={1200}
              height={820}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="animate-float-slow h-auto w-full drop-shadow-[0_28px_50px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
