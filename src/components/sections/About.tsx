import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Cpu,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { Button, Card, Reveal, Section } from "@/components/ui";

const deliveryUnits = [
  {
    icon: ShieldCheck,
    title: "Founder & Executive Strategy",
    role: "Leadership & Architecture",
    description:
      "Guides AI roadmaps, system architecture sign-off, and measurable ROI across every client engagement.",
    accent: "blue",
  },
  {
    icon: Cpu,
    title: "AI & Automation Engineering",
    role: "Chatbots · Voice · APIs",
    description:
      "Builds knowledge-grounded AI chatbots, neural voice receptionists, and resilient workflow integrations.",
    accent: "blue",
  },
  {
    icon: Smartphone,
    title: "CRM, Product & Mobile Team",
    role: "Pipelines · UI/UX · Apps",
    description:
      "Delivers zero-touch CRM automations, booking hubs, and cross-platform iOS & Android mobile apps.",
    accent: "blue",
  },
  {
    icon: Bot,
    title: "Maya — AI Agent",
    role: "24/7 Autonomous AI Assistant",
    description:
      "Our human-friendly AI Agent greets visitors naturally, answers questions in seconds, and syncs live leads to Google Sheets.",
    accent: "green",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="Founder · Team · AI Agent"
      title="Founder-led vision, specialist teams &"
      highlight="our 24/7 AI Agent."
      subtitle="Get World Digital unites executive founder oversight, dedicated engineering teams, and Maya—our human-friendly AI Agent—to deliver scalable automation and software."
      tone="dark"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Visual: Professional Group of People Team Photo + Maya AI Agent Portrait */}
        <Reveal className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#12355b]/90 bg-[#081629]/85 p-3.5 shadow-2xl shadow-black/45 backdrop-blur-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-[#0095ff]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-[#22c55e]/20 blur-3xl"
            />

            <div className="relative space-y-3">
              {/* Primary Widescreen Group of People Engineering Studio Photo */}
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#38bdf8]/35 bg-[#061224]">
                <Image
                  src="/home/team-boardroom.jpg"
                  alt="Get World Digital executive leadership and specialist team collaborating in the boardroom"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/95 via-[#040d1d]/20 to-transparent" />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#061428]/90 px-3 py-1 text-[10.5px] font-semibold text-[#38bdf8] backdrop-blur-md">
                  <Users className="h-3.5 w-3.5" />
                  Founder-Led Delivery Team
                </div>
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#38bdf8]/30 bg-[#061428]/90 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold tracking-tight text-white sm:text-sm">
                      Dedicated AI, CRM &amp; Product Specialists
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#38bdf8]">
                      5+ Years Experience · 150+ Production Projects Delivered
                    </p>
                  </div>
                </div>
              </div>

              {/* Maya — 24/7 AI Agent Portrait Spotlight */}
              <div className="group flex flex-col gap-3.5 rounded-2xl border border-[#4ade80]/35 bg-[#061822]/90 p-3 backdrop-blur-md transition-colors duration-300 hover:border-[#4ade80]/60 sm:flex-row sm:items-center">
                <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl border border-[#4ade80]/45 bg-[#061224] sm:h-28 sm:w-28">
                  <Image
                    src="/home/ai-agent-maya.jpg"
                    alt="Maya — Get World Digital 24/7 AI Agent"
                    fill
                    sizes="(min-width: 640px) 112px, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5 px-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-white">
                      <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
                      Maya · AI Agent
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/45 bg-[#22c55e]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#4ade80]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ade80]" />
                      Online 24/7
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Our autonomous AI Agent converses naturally like a human
                    consultant—answering questions in seconds and syncing live
                    customer data directly to Google Sheets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Company Work, Team Responsibilities & Maya AI Agent Overview */}
        <div className="space-y-6 lg:col-span-6">
          <Reveal delay={80}>
            <div className="space-y-3.5 text-base leading-relaxed text-slate-300">
              <p>
                With{" "}
                <strong className="font-semibold text-[#38bdf8]">
                  5+ years of experience
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#4ade80]">
                  150+ projects delivered
                </strong>
                , Get World Digital operates as a unified delivery engine—where
                founder-level strategy, specialized human engineering teams, and{" "}
                <strong className="font-semibold text-white">
                  Maya (our 24/7 AI Agent)
                </strong>{" "}
                work together on concrete business outcomes.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {deliveryUnits.map((unit, idx) => {
              const isAi = unit.accent === "green";
              return (
                <Reveal key={unit.title} delay={110 + idx * 60}>
                  <Card
                    tone="dark"
                    className={`h-full p-5 ${
                      isAi ? "border-[#22c55e]/50 bg-[#071d22]/85" : ""
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-110 ${
                          isAi
                            ? "border-[#22c55e]/55 bg-[#22c55e]/20 text-[#4ade80] group-hover:bg-[#16a34a] group-hover:text-white"
                            : "border-[#0284c7]/50 bg-[#0284c7]/20 text-[#38bdf8] group-hover:bg-gradient-to-br group-hover:from-[#0284c7] group-hover:to-[#16a34a] group-hover:text-white"
                        }`}
                      >
                        <unit.icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isAi
                            ? "border border-[#4ade80]/40 bg-[#22c55e]/15 text-[#4ade80]"
                            : "border border-[#12355b] bg-[#061428]/80 text-slate-300"
                        }`}
                      >
                        {unit.role}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {unit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {unit.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={320}>
            <div className="pt-1">
              <Button href="/about" variant="ghost">
                Explore Our Company, Team &amp; AI Agent
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
