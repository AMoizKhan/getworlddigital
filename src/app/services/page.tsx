import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import {
  Button,
  Card,
  Container,
  Reveal,
  Section,
  ServiceIcon,
} from "@/components/ui";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore GetWorldDigital services — AI Chatbots, AI Voice Receptionists, Lead Generation & Follow-up, Appointment Booking, Customer Support, Email & WhatsApp, CRM Automation, Custom AI Automation, and Mobile Applications.",
};

const engagementModels = [
  {
    icon: Target,
    title: "Fixed-Scope Delivery",
    description:
      "Clear milestones, defined deliverables, and predictable budgets for launches and redesigns.",
    badge: "Best for Launches",
  },
  {
    icon: Users,
    title: "Dedicated Product Pod",
    description:
      "Embedded senior AI engineers and designers iterating weekly alongside your internal leadership.",
    badge: "Best for Scaling",
  },
  {
    icon: ShieldCheck,
    title: "Ongoing Growth & Care",
    description:
      "Continuous performance optimization, automation tuning, and proactive technical support.",
    badge: "Best for Retention",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Dark AI Hero */}
      <section className="relative isolate overflow-hidden bg-transparent py-16 sm:py-22">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8] backdrop-blur-sm">
              <Layers className="h-3.5 w-3.5" />
              Services &amp; Capabilities
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              AI &amp; digital services built to{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                accelerate growth.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              From brand-trained AI chatbots and voice receptionists to custom
              CRM workflows and mobile apps, we pair senior strategy with clean
              execution across every stage of your roadmap.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/contact">
                Book a Consultation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button href="/solutions" variant="ghost">
                Explore Managed Solutions
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Grid — Unified Dark AI Canvas */}
      <Section
        id="solutions"
        eyebrow="What We Build"
        title="Full-spectrum"
        highlight="AI & digital services."
        subtitle="Select any service below to explore deliverables, tech stack, key outcomes, and our delivery workflow."
        tone="dark"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 70} className="h-full">
              <Card tone="dark" className="flex h-full flex-col overflow-hidden rounded-3xl p-0">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0095ff] via-[#38bdf8] to-[#22c55e] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#12355b]/70 bg-[#061224]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized={service.image.endsWith(".svg")}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  {service.metrics[0] ? (
                    <span className="absolute right-3.5 top-3.5 rounded-full border border-[#4ade80]/35 bg-[#111c2d]/90 px-3 py-1 text-[11px] font-bold text-[#38bdf8] shadow-sm backdrop-blur-md">
                      {service.metrics[0].value} · {service.metrics[0].label}
                    </span>
                  ) : null}
                  <div className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#4ade80]/40 bg-[#132033]/95 text-[#38bdf8] shadow-md shadow-black/40 backdrop-blur-sm transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 group-hover:border-[#0284c7] group-hover:bg-gradient-to-br group-hover:from-[#0284c7] group-hover:to-[#16a34a] group-hover:text-white">
                    <ServiceIcon slug={service.slug} className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-lg font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 border-t border-[#12355b]/60 pt-4">
                    {service.benefits.slice(0, 3).map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-xs font-medium text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ade80]" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between border-t border-[#12355b]/60 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38bdf8] transition-colors hover:text-white"
                    >
                      Explore service
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#12355b] bg-[#0d2542] text-[#38bdf8] transition-all duration-300 group-hover:border-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Engagement Models — Dark AI Band */}
      <Section
        eyebrow="How We Engage"
        title="Flexible ways to"
        highlight="work together."
        subtitle="Choose the delivery structure that best fits your timeline, internal team, and growth stage."
        align="center"
        tone="dark"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {engagementModels.map((model, idx) => (
            <Reveal key={model.title} delay={idx * 80} className="h-full">
              <Card tone="dark" className="flex h-full flex-col rounded-3xl p-7 text-left">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#0284c7]/50 bg-[#0d2542] text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                    <model.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#16a34a]/60 bg-[#16a34a]/35 px-3 py-1 text-[11px] font-semibold text-[#86efac]">
                    {model.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{model.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {model.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Consultation CTA Banner */}
        <Reveal delay={180}>
          <div className="relative isolate mt-12 overflow-hidden rounded-3xl border border-[#0284c7]/50 bg-[#091a30] p-8 shadow-2xl shadow-black/35 sm:p-11">
            <Image
              src="/home/cta-banner-ai.svg"
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="-z-10 object-cover object-center"
            />
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#0284c7]/35 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38bdf8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Custom Roadmap
                </span>
                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Need a tailored combination of AI &amp; mobile services?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                  Share your goals and our senior team will map out the right
                  architecture, scope, and timeline.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/contact">
                  Book a Consultation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="/portfolio" variant="secondary">
                  View Case Studies
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
