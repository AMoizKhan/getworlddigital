import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Briefcase,
  Clock,
  Compass,
  Eye,
  Sparkles,
} from "lucide-react";
import { Button, Card, Container, Reveal, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Junaid Zaman, Founder & CEO of Get World Digital — 5+ years of experience and 150+ AI automation, CRM, and digital product projects delivered.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-transparent py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
                About Us · Innovate · Automate · Grow
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Founded by Junaid Zaman to build AI systems that move businesses{" "}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                  forward.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Get World Digital is an AI automation and digital engineering
                company with{" "}
                <strong className="font-semibold text-[#38bdf8]">
                  5+ years of experience
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#4ade80]">
                  150+ projects delivered
                </strong>
                . Founded by{" "}
                <strong className="font-semibold text-white">
                  Junaid Zaman
                </strong>
                , we build practical AI chatbots, voice receptionists, CRM
                workflows, and mobile applications that drive measurable growth.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#12355b] bg-[#081629]/85 px-4 py-2 text-xs font-semibold text-slate-200">
                  <Clock className="h-4 w-4 text-[#38bdf8]" />
                  5+ Years Experience
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#12355b] bg-[#081629]/85 px-4 py-2 text-xs font-semibold text-slate-200">
                  <Briefcase className="h-4 w-4 text-[#4ade80]" />
                  150+ Projects Delivered
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">
                  Work With Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="/services" variant="ghost">
                  Explore Services
                </Button>
              </div>
            </div>

            {/* Founder Junaid Zaman + AI Bot Companion Showcase */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#12355b]/90 bg-[#081629]/85 p-3.5 shadow-2xl shadow-black/45 backdrop-blur-md">
                <div className="grid grid-cols-2 gap-3">
                  <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#38bdf8]/30 bg-[#061224]">
                    <Image
                      src="/home/founder-junaid-zaman.jpg"
                      alt="Junaid Zaman — Founder and CEO of Get World Digital"
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/90 via-transparent to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#38bdf8]/30 bg-[#061428]/90 px-3 py-2 backdrop-blur-md">
                      <p className="text-xs font-bold text-white sm:text-sm">
                        Junaid Zaman
                      </p>
                      <p className="text-[11px] font-semibold text-[#38bdf8]">
                        Founder &amp; CEO
                      </p>
                    </div>
                  </div>

                  <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#4ade80]/30 bg-[#061224]">
                    <Image
                      src="/home/founder-ai-bot.jpg"
                      alt="Get World Digital AI Bot Automation Companion"
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/90 via-transparent to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#4ade80]/30 bg-[#061428]/90 px-3 py-2 backdrop-blur-md">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-white sm:text-sm">
                        <Bot className="h-3.5 w-3.5 text-[#4ade80]" />
                        GWD AI Bot
                      </p>
                      <p className="text-[11px] font-semibold text-[#4ade80]">
                        24/7 Autonomous Agent
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Our Company"
        title="Mission &"
        highlight="Vision."
        subtitle="What guides Get World Digital across every AI workflow, automation system, and digital product we deliver."
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card tone="dark" className="h-full p-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Help organizations launch and scale AI &amp; digital products
                that eliminate repetitive manual work and create measurable
                business impact through craft, clarity, and reliability.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={90}>
            <Card tone="dark" className="h-full p-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#16a34a]/70 bg-[#16a34a]/25 text-[#4ade80] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#16a34a] group-hover:text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Become the trusted AI &amp; digital partner for ambitious brands
                worldwide—delivering intelligent automation, CRM pipelines, and
                modern software under one accountable roof.
              </p>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* Founder Spotlight — Company & Founder Only */}
      <Section
        eyebrow="Founder Spotlight"
        title="Meet the"
        highlight="Founder."
        subtitle="Direct founder-led strategy and execution behind every Get World Digital partnership."
        align="center"
        tone="dark"
      >
        <Reveal>
          <Card
            tone="dark"
            interactive={false}
            className="mx-auto max-w-4xl rounded-3xl p-7 text-left sm:p-10"
          >
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="flex flex-col items-center text-center md:col-span-4">
                <div className="relative h-36 w-36 overflow-hidden rounded-full shadow-xl shadow-black/50 ring-2 ring-[#38bdf8]/70 sm:h-40 sm:w-40">
                  <Image
                    src="/home/founder-junaid-zaman.jpg"
                    alt="Junaid Zaman — Founder & CEO of Get World Digital"
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  Junaid Zaman
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#38bdf8]">
                  Founder &amp; CEO
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/40 bg-[#22c55e]/15 px-3 py-1 text-xs font-semibold text-[#4ade80]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Get World Digital
                </span>
              </div>

              <div className="space-y-4 md:col-span-8">
                <p className="text-base leading-relaxed text-slate-200">
                  Junaid Zaman founded{" "}
                  <strong className="font-bold text-white">
                    Get World Digital
                  </strong>{" "}
                  to bridge the gap between complex AI technology and real,
                  everyday business growth. Over the past{" "}
                  <strong className="font-semibold text-[#38bdf8]">
                    5+ years
                  </strong>
                  , he has guided{" "}
                  <strong className="font-semibold text-[#4ade80]">
                    150+ projects
                  </strong>{" "}
                  from initial strategy through production deployment.
                </p>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Whether designing a 24/7 AI chatbot, automating clinic and
                  sales bookings via AI voice receptionists, unifying CRM
                  pipelines, or shipping cross-platform mobile apps, Junaid
                  remains directly focused on clean architecture, transparent
                  delivery, and measurable client ROI.
                </p>
                <div className="pt-2">
                  <Button href="/contact">
                    Work With Us
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>
    </>
  );
}
