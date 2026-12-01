import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  Layers,
  Route,
  Sparkles,
} from "lucide-react";
import {
  AccordionList,
  Button,
  Card,
  Container,
  Reveal,
  Section,
  ServiceIcon,
} from "@/components/ui";
import { projects, type Project } from "@/data/projects";
import {
  getAllServiceSlugs,
  getServiceBySlug,
  services,
} from "@/data/services";

const SERVICE_CASE_STUDY_SLUGS: Record<string, [string, string]> = {
  "ai-chatbot": ["retail-ecommerce-rebuild", "education-lms-platform"],
  "ai-voice-receptionist": [
    "ai-voice-receptionist-clinic",
    "healthcare-patient-portal",
  ],
  "lead-generation-follow-up": [
    "education-lms-platform",
    "retail-ecommerce-rebuild",
  ],
  "appointment-booking-automation": [
    "healthcare-patient-portal",
    "ai-voice-receptionist-clinic",
  ],
  "customer-support-automation": [
    "autonomous-invoice-ai-pipeline",
    "retail-ecommerce-rebuild",
  ],
  "email-whatsapp-automation": [
    "hospitality-brand-refresh",
    "retail-ecommerce-rebuild",
  ],
  "crm-automation": ["saas-marketing-site", "education-lms-platform"],
  "custom-ai-automation": [
    "autonomous-invoice-ai-pipeline",
    "saas-marketing-site",
  ],
  "mobile-application": ["fintech-mobile-app", "hospitality-brand-refresh"],
};

function getCaseStudiesForService(slug: string): Project[] {
  const mappedSlugs = SERVICE_CASE_STUDY_SLUGS[slug];
  if (!mappedSlugs) {
    return projects.slice(0, 2);
  }
  const matched = mappedSlugs
    .map((projectSlug) => projects.find((item) => item.slug === projectSlug))
    .filter((item): item is Project => Boolean(item));
  return matched.length > 0 ? matched : projects.slice(0, 2);
}

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);
  const caseStudies = getCaseStudiesForService(service.slug);

  return (
    <>
      {/* Split Dark AI Hero */}
      <section className="relative isolate overflow-hidden bg-transparent py-14 sm:py-20">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-[#38bdf8]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <Link
              href="/services"
              className="transition-colors hover:text-[#38bdf8]"
            >
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-semibold text-white">{service.title}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284c7] to-[#16a34a] text-white shadow-lg shadow-[#0284c7]/35">
                  <ServiceIcon slug={service.slug} className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8]">
                  Core Service
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 text-base font-semibold text-[#38bdf8] sm:text-lg">
                {service.tagline}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">
                  Start This Project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="#roadmap" variant="ghost">
                  View Roadmap
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-3xl border border-[#12355b]/80 bg-[#091a30]/75 p-3 shadow-2xl shadow-black/40 backdrop-blur-md transition-all duration-500 hover:border-[#0284c7]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#061224]">
                  <Image
                    src={service.image}
                    alt={`${service.title} workflow preview`}
                    fill
                    unoptimized={service.image.endsWith(".svg")}
                    loading="eager"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3-KPI Impact Band */}
          <div className="mt-14 rounded-3xl border border-[#12355b]/80 bg-[#091a30]/80 px-6 py-7 shadow-xl shadow-black/30 backdrop-blur-md">
            <dl className="grid grid-cols-1 divide-y divide-[#12355b]/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {service.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col items-center py-4 text-center sm:px-6 sm:py-1"
                >
                  <dd className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-3xl font-extrabold tracking-tight text-transparent tabular-nums sm:text-4xl">
                    {metric.value}
                  </dd>
                  <dt className="mt-1.5 text-sm font-semibold text-slate-200">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Deliverables Grid — Unified Dark AI Canvas */}
      <Section
        eyebrow="What's Included"
        title="Scope &"
        highlight="key deliverables."
        subtitle="Everything needed to take your automation or product from discovery to a reliable live launch."
        align="center"
        tone="dark"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65} className="h-full">
              <Card tone="dark" className="flex h-full flex-col rounded-3xl p-6 text-left">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0095ff] via-[#38bdf8] to-[#22c55e] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold tracking-widest text-slate-400 transition-colors group-hover:text-[#38bdf8]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Implementation Path & Roadmap — Dark AI Band */}
      <Section
        id="roadmap"
        eyebrow="Execution Path & Roadmap"
        title="Your step-by-step"
        highlight="delivery roadmap."
        subtitle="A clear, structured path from initial audit to production rollout with verified milestones at every phase."
        tone="dark"
      >
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-11 hidden h-0.5 bg-gradient-to-r from-[#0284c7]/40 via-[#4ade80]/70 to-[#16a34a]/60 lg:block"
          />

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80} className="h-full">
                <li className="group relative flex h-full list-none flex-col rounded-3xl border border-[#12355b]/80 bg-[#091a30]/80 p-6 shadow-lg shadow-black/25 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0284c7] hover:bg-[#0d2340]/90">
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0284c7] to-[#16a34a] text-sm font-extrabold text-white shadow-md shadow-[#0284c7]/35 transition-transform duration-300 group-hover:scale-110">
                      0{item.step}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#0284c7]/50 bg-[#0284c7]/20 px-3 py-1 text-[11px] font-semibold text-[#38bdf8]">
                      <Clock className="h-3 w-3" />
                      {item.duration}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.09em] text-slate-400">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-[#12355b]/60 pt-4">
                    <p className="flex items-start gap-2 text-xs font-semibold text-slate-100">
                      <Route className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ade80]" />
                      <span>{item.milestone}</span>
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Benefits & Stack Split — Unified Dark AI Canvas */}
      <Section
        eyebrow="Why It Works"
        title="Business outcomes &"
        highlight="technology stack."
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {service.benefits.map((benefit, idx) => (
              <Reveal key={benefit} delay={idx * 65} className="h-full">
                <Card tone="dark" className="flex h-full items-start gap-3.5 rounded-2xl p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="pt-1 text-sm font-semibold leading-snug text-slate-100">
                    {benefit}
                  </span>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="lg:col-span-5">
            <Card
              tone="dark"
              interactive={false}
              className="flex h-full flex-col justify-between rounded-3xl p-7"
            >
              <div>
                <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  Core Tools &amp; Technologies
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Proven APIs, AI models, and cloud integrations selected for
                  speed, security, and maintainability.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#12355b] bg-[#061224]/85 px-3.5 py-1.5 text-xs font-semibold text-[#38bdf8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#12355b]/60 pt-5">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Compare all services
                </Link>
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* Case Studies Showcase — Dark AI Band */}
      <Section
        eyebrow="Featured Case Studies"
        title={`${service.title}`}
        highlight="in production."
        subtitle="Real client implementations engineered with our automation architecture and measurable production impact."
        tone="dark"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((study, idx) => (
            <Reveal key={study.slug} delay={idx * 80} className="h-full">
              <Card
                tone="dark"
                className="flex h-full flex-col overflow-hidden rounded-3xl p-0"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#12355b]/70 bg-[#061224]">
                  <Image
                    src={study.image}
                    alt={`${study.title} — ${study.client}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051020]/75 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#4ade80]/35 bg-[#061224]/90 px-3 py-1 text-xs font-semibold text-[#38bdf8] shadow-sm backdrop-blur-md">
                      {study.industry}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#4ade80]">
                    {study.client}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                    {study.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                    {study.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#12355b]/60 pt-4">
                    {study.results.slice(0, 2).map((result) => (
                      <li
                        key={result}
                        className="flex items-start gap-2 text-sm font-medium text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button href="/portfolio" variant="ghost">
            Browse Main Portfolio
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </Section>

      {/* Service FAQs — Dark AI Band */}
      <Section
        eyebrow="Common Questions"
        title="Frequently asked"
        highlight="about this service."
        align="center"
        tone="dark"
      >
        <AccordionList items={service.faqs} tone="dark" />
      </Section>

      {/* Dark AI Wave CTA Banner */}
      <section className="bg-transparent py-14">
        <Container>
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-3xl border border-[#0284c7]/50 bg-[#091a30] p-8 text-center shadow-2xl shadow-black/40 sm:p-14">
              <Image
                src="/home/cta-banner-ai.svg"
                alt=""
                fill
                unoptimized
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="-z-10 object-cover object-center"
              />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#0284c7]/35 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8]">
                <Layers className="h-3.5 w-3.5" />
                Ready to Automate?
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-4xl">
                Let&apos;s plan your{" "}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                  {service.title}
                </span>{" "}
                roadmap.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Share your goals and we&apos;ll send back a clear scope,
                timeline, and tailored implementation plan within 24 hours.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/contact">
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="/services" variant="secondary">
                  View All Services
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Related Services — Dark Band */}
      <Section
        eyebrow="Explore More"
        title="Related"
        highlight="services."
        tone="dark"
      >
        <div className="grid gap-6 sm:grid-cols-3">
          {related.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 70} className="h-full">
              <Card tone="dark" className="flex h-full flex-col overflow-hidden rounded-3xl p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#12355b]/70 bg-[#0d2542]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized={item.image.endsWith(".svg")}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284c7]/60 bg-[#091a30]/95 text-[#38bdf8] shadow-sm transition-all duration-300 group-hover:bg-[#0284c7] group-hover:text-white">
                    <ServiceIcon slug={item.slug} className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-white group-hover:text-[#38bdf8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-300">
                    {item.shortDescription}
                  </p>
                  <Link
                    href={`/services/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#38bdf8] hover:text-white"
                  >
                    Explore service
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
