import Image from "next/image";
import { type CSSProperties } from "react";
import { ArrowRight, Star } from "lucide-react";
import { Button, Container, Reveal } from "@/components/ui";
import { testimonials } from "@/data/testimonials";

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
            <span className="inline-flex items-center rounded-full border border-[#006466]/60 bg-[#006466]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5eead4] backdrop-blur-sm">
              Client Stories
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              What Our{" "}
              <span className="bg-gradient-to-r from-[#5eead4] via-[#2dd4bf] to-[#d8b4fe] bg-clip-text text-transparent">
                Clients
              </span>{" "}
              Say
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Real stories from real partners. Our clients share how our AI
              automation and engineering made a measurable impact on their
              growth.
            </p>
          </div>
        </Reveal>
      </Container>

      {/* Continuous Slow Smooth Horizontal Marquee */}
      <div className="relative mt-12 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          style={{ "--marquee-duration": "56s" } as CSSProperties}
          className="animate-marquee-slow"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[330px] shrink-0 pr-6 sm:w-[390px]"
            >
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#144552]/80 bg-[#1a263b]/85 p-7 shadow-xl shadow-black/30 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#2dd4bf]/60 hover:bg-[#232b45]/95 hover:shadow-2xl hover:shadow-[#006466]/20">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="select-none font-serif text-5xl font-bold leading-none text-[#2dd4bf]/45 transition-colors duration-300 group-hover:text-[#2dd4bf]"
                    >
                      &ldquo;
                    </span>
                    <div
                      className="flex gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star
                          key={`${item.id}-${idx}-s-${sIdx}`}
                          className="h-4 w-4 fill-[#2dd4bf] text-[#2dd4bf]"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Client human portrait & meta */}
                <div className="mt-6 flex items-center gap-3.5 border-t border-[#144552]/60 pt-5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#006466]/60 transition-transform duration-300 group-hover:scale-105 group-hover:ring-[#2dd4bf]">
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
