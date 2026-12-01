import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  AccordionList,
  Button,
  Card,
  Container,
  Reveal,
  Section,
  SolutionIcon,
} from "@/components/ui";
import {
  getAllSolutionSlugs,
  getSolutionBySlug,
  solutions,
} from "@/data/solutions";

type SolutionPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return { title: "Solution Not Found" };
  }

  return {
    title: solution.title,
    description: solution.shortDescription,
  };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const otherSolutions = solutions.filter((item) => item.slug !== solution.slug);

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
              href="/solutions"
              className="transition-colors hover:text-[#38bdf8]"
            >
              Solutions
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-semibold text-white">{solution.title}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284c7] to-[#16a34a] text-white shadow-lg shadow-[#0284c7]/35">
                  <SolutionIcon slug={solution.slug} className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8]">
                  Managed Solution
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                {solution.title}
              </h1>
              <p className="mt-3 text-base font-semibold text-[#38bdf8] sm:text-lg">
                {solution.tagline}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                {solution.overview}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">
                  Book a Consultation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="/solutions" variant="ghost">
                  All Solutions
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-3xl border border-[#12355b]/80 bg-[#091a30]/75 p-3 shadow-2xl shadow-black/40 backdrop-blur-md transition-all duration-500 hover:border-[#0284c7]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={solution.image}
                    alt={`${solution.title} showcase`}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3-KPI Impact Strip */}
          <div className="mt-14 rounded-3xl border border-[#12355b]/80 bg-[#091a30]/80 px-6 py-7 shadow-xl shadow-black/30 backdrop-blur-md">
            <dl className="grid grid-cols-1 divide-y divide-[#12355b]/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {solution.metrics.map((metric) => (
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

      {/* Challenges We Solve — Dark Band */}
      <Section
        eyebrow="Problems We Solve"
        title="Turning friction into"
        highlight="reliable momentum."
        subtitle="See how we replace common operational bottlenecks with clean, dependable systems."
        tone="dark"
      >
        <div className="space-y-4">
          {solution.challenges.map((entry, idx) => (
            <Reveal key={entry.problem} delay={idx * 75}>
              <Card tone="dark" className="rounded-3xl p-6 sm:p-7">
                <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#16a34a]/60 bg-[#16a34a]/30 text-[#86efac]">
                      <AlertCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
                        Common Bottleneck
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-slate-300">
                        {entry.problem}
                      </p>
                    </div>
                  </div>

                  <div className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] md:flex">
                    <ArrowRight className="h-4 w-4" />
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8]">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#38bdf8]">
                        Our Solution
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-white">
                        {entry.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Core Capabilities — Dark Band */}
      <Section
        eyebrow="Capabilities"
        title="What's included in"
        highlight={`${solution.title}.`}
        subtitle="Comprehensive modules tailored to your team size, tools, and compliance requirements."
        align="center"
        tone="dark"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solution.capabilities.map((cap, idx) => (
            <Reveal key={cap.title} delay={idx * 65} className="h-full">
              <Card tone="dark" className="flex h-full flex-col rounded-3xl p-6 text-left">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0284c7] via-[#4ade80] to-[#16a34a] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284c7]/50 bg-[#0d2542] text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold tracking-widest text-slate-500 transition-colors group-hover:text-[#38bdf8]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {cap.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Key Benefits — Dark Band */}
      <Section
        eyebrow="Key Outcomes"
        title="Measurable impact for"
        highlight="your team."
        tone="dark"
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {solution.benefits.map((benefit, idx) => (
            <Reveal key={benefit} delay={idx * 65}>
              <li className="list-none">
                <Card tone="dark" className="flex items-start gap-3.5 rounded-2xl p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <span className="pt-1 text-sm font-semibold text-white sm:text-base">
                    {benefit}
                  </span>
                </Card>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* 4-Step Rollout Flow — Dark Band */}
      <Section
        eyebrow="Implementation"
        title="Smooth rollout in"
        highlight="four clear steps."
        subtitle="Designed for rapid value with zero disruption to your day-to-day business."
        tone="dark"
      >
        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {solution.process.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 75}>
              <li className="group flex list-none flex-col items-center text-center">
                <div className="relative flex h-[62px] w-full items-start justify-center overflow-hidden">
                  <span className="select-none text-[5.5rem] font-black leading-[0.82] tracking-tighter text-[#0d2542] tabular-nums transition-all duration-500 group-hover:-translate-y-1 group-hover:text-[#4ade80]">
                    0{item.step}
                  </span>
                </div>
                <div className="relative mt-1 h-[2px] w-full bg-[#12355b]/70">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 h-full w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0284c7] via-[#4ade80] to-[#16a34a] transition-all duration-500 group-hover:w-16"
                  />
                </div>
                <h3 className="mt-5 text-base font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Solution FAQs — Dark Band */}
      <Section
        eyebrow="FAQ"
        title="Common questions about"
        highlight={`${solution.title}.`}
        align="center"
        tone="dark"
      >
        <AccordionList items={solution.faqs} tone="dark" />
      </Section>

      {/* Dark AI Wave Consultation Banner */}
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
              <h2 className="text-2xl font-bold text-white sm:text-4xl">
                Ready to modernize with{" "}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                  {solution.title}?
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Book a free consultation with our specialists to review your
                current setup and receive an actionable rollout plan.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/contact">
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="/solutions" variant="secondary">
                  Explore All Solutions
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Other Solutions — Dark Band */}
      <Section
        eyebrow="More Solutions"
        title="Explore other"
        highlight="solutions."
        tone="dark"
      >
        <div className="grid gap-6 sm:grid-cols-3">
          {otherSolutions.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 70} className="h-full">
              <Card tone="dark" className="flex h-full flex-col rounded-3xl p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0284c7]/50 bg-[#0d2542] text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                  <SolutionIcon slug={item.slug} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {item.shortDescription}
                </p>
                <Link
                  href={`/solutions/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#38bdf8] hover:text-white"
                >
                  View solution
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
