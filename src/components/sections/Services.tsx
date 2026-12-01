import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button, Card, Reveal, Section, ServiceIcon } from "@/components/ui";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Our Services"
      title="AI & automation built around"
      highlight="your business."
      subtitle="Explore our 9 specialized AI automation, CRM, and mobile product services—each engineered for rapid deployment and measurable ROI."
      align="center"
      tone="dark"
    >
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => {
          const leadMetric = service.metrics[0];
          const code = String(idx + 1).padStart(2, "0");

          return (
            <Reveal key={service.slug} delay={idx * 65} className="h-full">
              <Card
                tone="dark"
                className="flex h-full flex-col overflow-hidden rounded-3xl border-[#12355b]/85 bg-[#051020]/85 p-0 shadow-xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#4ade80]/60 hover:bg-[#1d2842]/95 hover:shadow-2xl hover:shadow-[#0284c7]/25"
              >
                {/* Animated luminous gradient top edge */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0095ff] via-[#38bdf8] to-[#22c55e] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                {/* Crisp SaaS / Mobile UI Preview */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#12355b]/70 bg-[#0f1a2a]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized={service.image.endsWith(".svg")}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051020] via-[#051020]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

                  {/* Floating ROI metric badge top-right */}
                  {leadMetric ? (
                    <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/35 bg-[#111c2d]/88 px-3 py-1 text-[11px] font-bold text-[#38bdf8] shadow-md backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-[#4ade80]" />
                      {leadMetric.value} · {leadMetric.label}
                    </span>
                  ) : null}

                  {/* Icon + Index bottom row */}
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#4ade80]/40 bg-[#132033]/95 text-[#38bdf8] shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 group-hover:border-[#0284c7] group-hover:bg-gradient-to-br group-hover:from-[#0284c7] group-hover:to-[#16a34a] group-hover:text-white">
                      <ServiceIcon slug={service.slug} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-slate-300/80 transition-colors group-hover:text-[#38bdf8]">
                      {code}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 text-left">
                  <h3 className="text-lg font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#38bdf8]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {service.shortDescription}
                  </p>

                  {/* 2 High-Value Outcome Bullets */}
                  <ul className="mt-4 flex-1 space-y-2 border-t border-[#12355b]/60 pt-4">
                    {service.benefits.slice(0, 2).map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-xs font-medium text-slate-200/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ade80]" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer CTA */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#12355b]/60 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38bdf8] transition-colors hover:text-white"
                    >
                      Explore service
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`Open ${service.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#12355b] bg-[#0d2542]/70 text-[#38bdf8] transition-all duration-300 group-hover:border-[#0284c7] group-hover:bg-gradient-to-r group-hover:from-[#0284c7] group-hover:to-[#16a34a] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={200}>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Button href="/services" variant="primary">
            Explore All 9 Services
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <Button href="/contact" variant="ghost">
            Get a Custom AI Roadmap
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
