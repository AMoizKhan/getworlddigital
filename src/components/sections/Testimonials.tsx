import Image from "next/image";
import { type CSSProperties } from "react";
import { ArrowRight, Star } from "lucide-react";
import { Button, Container, Reveal } from "@/components/ui";
import { testimonials } from "@/data/testimonials";

function ReviewStars({ rating, id }: { rating: number; id: string }) {
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`${rating} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, sIdx) => {
          const starPos = sIdx + 1;
          const isFull = rating >= starPos;
          const isHalf = !isFull && rating >= starPos - 0.5;

          if (isFull) {
            return (
              <Star
                key={`${id}-s-${sIdx}`}
                className="h-4 w-4 fill-[#00b67a] text-[#00b67a]"
              />
            );
          }

          if (isHalf) {
            return (
              <span
                key={`${id}-s-${sIdx}`}
                className="relative inline-flex h-4 w-4"
              >
                <Star className="h-4 w-4 text-slate-600" />
                <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                  <Star className="h-4 w-4 fill-[#00b67a] text-[#00b67a]" />
                </span>
              </span>
            );
          }

          return (
            <Star
              key={`${id}-s-${sIdx}`}
              className="h-4 w-4 text-slate-600"
            />
          );
        })}
      </div>

      <span className="rounded-md border border-[#12355b] bg-[#061428]/90 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-slate-200">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export function Testimonials() {
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-transparent py-18 text-slate-100 sm:py-22"
    >
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#38bdf8] backdrop-blur-sm">
              Client Reviews
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              What Our{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                Clients
              </span>{" "}
              Say
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Honest feedback from real partners sharing how our AI automation
              and engineering impacted their operations and growth.
            </p>
          </div>

          {/* Trustpilot Verified Review Banner right above Client Reviews */}
          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2.5 rounded-2xl border border-[#12355b]/90 bg-[#081629]/85 px-6 py-4 shadow-xl shadow-black/30 backdrop-blur-md">
            <div className="inline-flex items-center gap-1.5">
              <Star className="h-5 w-5 fill-[#00b67a] text-[#00b67a]" />
              <span className="text-base font-extrabold tracking-tight text-white">
                Trustpilot
              </span>
            </div>

            <div
              className="flex items-center gap-1"
              aria-label="Rated 4.7 out of 5 stars on Trustpilot"
            >
              {[1, 2, 3, 4].map((idx) => (
                <span
                  key={idx}
                  className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#00b67a] text-white shadow-sm"
                >
                  <Star className="h-3.5 w-3.5 fill-white text-white" />
                </span>
              ))}
              {/* 5th square half-filled for authentic 4.7/5 look */}
              <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-[4px] bg-slate-700 text-white shadow-sm">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[70%] bg-[#00b67a]"
                />
                <Star className="relative z-10 h-3.5 w-3.5 fill-white text-white" />
              </span>
            </div>

            <p className="text-xs font-medium text-slate-300 sm:text-sm">
              <span className="font-bold text-white">Excellent</span>
              <span className="mx-1.5 text-slate-500">·</span>
              <span className="font-bold text-[#4ade80]">4.7</span>/5 based on{" "}
              <span className="font-semibold text-white">
                120+ verified reviews
              </span>
            </p>
          </div>
        </Reveal>
      </Container>

      {/* Continuous Slow Smooth Horizontal Marquee */}
      <div className="relative mt-10 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          style={{ "--marquee-duration": "56s" } as CSSProperties}
          className="animate-marquee-slow"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[330px] shrink-0 pr-6 sm:w-[390px]"
            >
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#12355b]/85 bg-[#081629]/88 p-7 shadow-xl shadow-black/35 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#38bdf8]/60 hover:bg-[#0d2440]/95 hover:shadow-2xl hover:shadow-[#0284c7]/20">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="select-none font-serif text-5xl font-bold leading-none text-[#38bdf8]/45 transition-colors duration-300 group-hover:text-[#4ade80]"
                    >
                      &ldquo;
                    </span>
                    <ReviewStars
                      rating={item.rating}
                      id={`${item.id}-${idx}`}
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Client human portrait & meta */}
                <div className="mt-6 flex items-center gap-3.5 border-t border-[#12355b]/65 pt-5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#0284c7]/60 transition-transform duration-300 group-hover:scale-105 group-hover:ring-[#4ade80]">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">
                      {item.name}
                    </p>
                    <p className="truncate text-xs font-medium text-slate-400">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <Container>
        <Reveal delay={120}>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" variant="primary">
              Start Your Success Story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
