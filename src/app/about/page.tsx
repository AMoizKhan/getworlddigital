import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  Eye,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Button, Card, Container, Reveal, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Get World Digital — founder-led AI strategy, our professional specialist engineering & design team, actual client deliverables, and Maya, our 24/7 AI Agent.",
};

const founderPillars = [
  {
    title: "AI & System Architecture Sign-Off",
    detail:
      "Every chatbot, voice agent, CRM, and app blueprint is reviewed for scalability and reliability.",
  },
  {
    title: "Direct Client ROI Governance",
    detail:
      "Roadmaps are anchored to measurable time savings, faster lead response, and revenue lift.",
  },
  {
    title: "Enterprise Security & Data Hygiene",
    detail:
      "Private APIs, server-side validation, and clean Google Sheets / CRM data pipelines by default.",
  },
  {
    title: "End-to-End Delivery Accountability",
    detail:
      "Transparent weekly sprints from discovery call through launch and post-launch optimization.",
  },
];

// Dedicated Professional Team — Strictly Specialist Team Members (No Founder in Team)
const professionalTeam = [
  {
    name: "Ethan Walker",
    role: "AI Solutions Architect",
    department: "AI & Automation",
    image: "/team/team-ethan.jpg",
    focus:
      "Architects production RAG chatbots, neural voice receptionists, and private LLM automation pipelines.",
    skills: ["AI Chatbots", "Voice Agents", "LLM Guardrails"],
    isAiAgent: false,
  },
  {
    name: "Hannah Miller",
    role: "Head of Product & UI/UX Design",
    department: "Product Design",
    image: "/team/team-hannah.jpg",
    focus:
      "Designs conversion-focused SaaS dashboards, interactive prototypes, and modern brand experiences.",
    skills: ["UI/UX Systems", "Dashboards", "Conversion UX"],
    isAiAgent: false,
  },
  {
    name: "Daniel Hayes",
    role: "Lead CRM & Automation Engineer",
    department: "Revenue Ops & CRM",
    image: "/team/team-daniel.jpg",
    focus:
      "Engineers HubSpot & Salesforce integrations, automated WhatsApp/email drips, and booking workflows.",
    skills: ["CRM Sync", "Lead Funnels", "API Workflows"],
    isAiAgent: false,
  },
  {
    name: "Ryan Mitchell",
    role: "Senior Mobile App Engineer",
    department: "Mobile & Cloud",
    image: "/team/team-ryan.jpg",
    focus:
      "Builds high-performance cross-platform iOS and Android apps in Flutter and React Native.",
    skills: ["iOS & Android", "Flutter", "Cloud APIs"],
    isAiAgent: false,
  },
];

const teamDivisions = [
  {
    icon: Cpu,
    title: "AI & Automation Engineering",
    role: "Core Specialist Team",
    summary:
      "Architects and deploys production AI systems grounded strictly in client business data with enterprise guardrails.",
    responsibilities: [
      "Custom RAG chatbots & knowledge-base training",
      "24/7 neural AI voice receptionists & call routing",
      "Automated document extraction & private API agents",
    ],
    deliverables: ["AI Chatbots", "AI Voice Agents", "Custom AI Pipelines"],
    isAiAgent: false,
  },
  {
    icon: Workflow,
    title: "CRM & Revenue Operations",
    role: "Systems & Growth Team",
    summary:
      "Eliminates manual data entry and slow follow-ups by connecting lead sources, CRMs, calendars, and messaging channels.",
    responsibilities: [
      "HubSpot, Salesforce & Google Sheets live sync",
      "Sub-60-second automated WhatsApp, SMS & email drips",
      "Self-serve booking calendars & reminder workflows",
    ],
    deliverables: ["CRM Automation", "Lead Follow-Up", "Booking Systems"],
    isAiAgent: false,
  },
  {
    icon: Smartphone,
    title: "Product Design & Mobile Engineering",
    role: "UI/UX & App Builders",
    summary:
      "Designs clean, conversion-driven interfaces and ships fast cross-platform iOS, Android, and web applications.",
    responsibilities: [
      "Interactive UX prototypes & scalable design systems",
      "Cross-platform iOS & Android engineering (Flutter / React Native)",
      "Real-time telemetry dashboards & client web portals",
    ],
    deliverables: ["Mobile Apps", "SaaS Dashboards", "UI/UX Systems"],
    isAiAgent: false,
  },
  {
    icon: Bot,
    title: "Maya — AI Agent",
    role: "24/7 Autonomous AI Team Member",
    summary:
      "Maya is our dedicated AI Agent—designed to converse naturally like a human specialist while operating 24/7 to assist visitors, qualify project goals, and sync customer data live to Google Sheets.",
    responsibilities: [
      "Warm, human-like <2-second replies grounded in verified company services",
      "Automated lead capture & live conversation updates in Google Sheets",
      "Smart escalation & instant email notifications to our human specialists",
    ],
    deliverables: [
      "24/7 Live AI Agent",
      "Human-Like Support",
      "Live Sheet Sync",
    ],
    isAiAgent: true,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Company Hero — Specialist Team & AI Delivery Engine */}
      <section className="relative isolate overflow-hidden bg-transparent py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
                About Get World Digital · Innovate · Automate · Grow
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                A professional engineering team &amp; AI delivery engine built
                to move businesses{" "}
                <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
                  forward.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Get World Digital is an AI automation and software engineering
                company with{" "}
                <strong className="font-semibold text-[#38bdf8]">
                  5+ years of experience
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#4ade80]">
                  150+ projects delivered
                </strong>
                . We combine executive strategy, dedicated specialist teams, and
                Maya—our 24/7 AI Agent—to deliver real operational impact.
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

            {/* Executive Boardroom Team Collaboration Photo */}
            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-3xl border border-[#12355b]/90 bg-[#081629]/85 p-3 shadow-2xl shadow-black/45 backdrop-blur-md">
                <div className="relative overflow-hidden rounded-2xl bg-[#061224]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src="/home/team-boardroom.jpg"
                      alt="Get World Digital executive leadership and specialist team collaborating in the boardroom"
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/80 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#12355b]/90 bg-[#061428]/95 px-4 py-2.5 sm:absolute sm:inset-x-4 sm:bottom-4 sm:rounded-2xl sm:border sm:bg-[#061428]/90 sm:backdrop-blur-md">
                    <span className="text-xs font-bold text-white">
                      Dedicated AI, CRM &amp; Product Delivery Pods
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4ade80]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#4ade80]" />
                      Human Craft + AI Speed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Executive Founder Leadership Section — Separate from Team, Strictly No Photo / No Name */}
      <Section
        eyebrow="Executive Leadership"
        title="Guided by our"
        highlight="Founder & CEO."
        subtitle="Company-first architectural leadership ensuring every automation, chatbot, CRM system, and mobile product meets enterprise standards."
        tone="dark"
      >
        <Reveal>
          <Card
            tone="dark"
            interactive={false}
            className="overflow-hidden rounded-3xl border-[#12355b]/95 bg-[#081629]/90 p-7 sm:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-5 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#0284c7]/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8]">
                  <Layers className="h-3.5 w-3.5" />
                  Founder Mandate
                </div>

                <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Turning complex AI technology into dependable, revenue-driving
                  business systems.
                </h3>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Our Founder &amp; CEO established{" "}
                  <strong className="font-semibold text-white">
                    Get World Digital
                  </strong>{" "}
                  around a simple standard: focus on real business outcomes,
                  not hype. Every AI workflow, customer chatbot, voice
                  receptionist, and software platform is architected to remove
                  manual bottlenecks and deliver measurable ROI.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <div className="rounded-2xl border border-[#12355b] bg-[#061428]/90 px-4 py-3">
                    <p className="text-xl font-extrabold text-[#38bdf8]">5+</p>
                    <p className="text-[11px] font-semibold text-slate-400">
                      Years Experience
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#12355b] bg-[#061428]/90 px-4 py-3">
                    <p className="text-xl font-extrabold text-[#4ade80]">150+</p>
                    <p className="text-[11px] font-semibold text-slate-400">
                      Projects Delivered
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#12355b] bg-[#061428]/90 px-4 py-3">
                    <p className="text-xl font-extrabold text-white">120+</p>
                    <p className="text-[11px] font-semibold text-slate-400">
                      Global Clients
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {founderPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#12355b] bg-[#061428]/85 p-5 transition-colors duration-300 hover:border-[#38bdf8]/50"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[#22c55e]/40 bg-[#22c55e]/15 text-[#4ade80]">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <h4 className="text-sm font-bold text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>

      {/* Dedicated Professional Team Showcase (Strictly NO Founder in Team) */}
      <Section
        eyebrow="Our Specialists"
        title="Meet our"
        highlight="professional team."
        subtitle="Experienced engineers, architects, and designers who build, integrate, and scale every client system—supported 24/7 by Maya, our AI Agent."
        align="center"
        tone="dark"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {professionalTeam.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 70} className="h-full">
              <Card
                tone="dark"
                className="flex h-full flex-col overflow-hidden rounded-3xl p-0 text-left"
              >
                <div className="relative aspect-square w-full overflow-hidden border-b border-[#12355b]/80 bg-[#051020]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/85 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#38bdf8]/40 bg-[#061428]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#38bdf8] backdrop-blur-md">
                    {member.department}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#4ade80]">
                    {member.role}
                  </p>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-300">
                    {member.focus}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#12355b]/60 pt-3.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#12355b] bg-[#061428]/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Team Roles, Actual Work & Maya (Our 24/7 AI Agent) */}
      <Section
        eyebrow="Responsibilities & Deliverables"
        title="What our teams deliver &"
        highlight="Maya, our AI Agent."
        subtitle="Every division owns clear responsibilities and measurable client outcomes—supported around the clock by Maya, our human-friendly AI Agent."
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {teamDivisions.map((unit, idx) => (
            <Reveal key={unit.title} delay={idx * 75} className="h-full">
              <Card
                tone="dark"
                className={`flex h-full flex-col justify-between rounded-3xl p-7 ${
                  unit.isAiAgent
                    ? "border-[#22c55e]/55 bg-[#071d22]/90 shadow-xl shadow-[#16a34a]/15"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {unit.isAiAgent ? (
                        <div className="w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-[#4ade80]/60 bg-[#061224] shadow-lg shadow-[#22c55e]/25">
                          <Image
                            src="/home/ai-agent-maya.jpg"
                            alt="Maya — Get World Digital 24/7 AI Agent"
                            width={896}
                            height={1200}
                            sizes="56px"
                            className="block h-auto w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#0284c7]/55 bg-[#0284c7]/20 text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#0284c7] group-hover:to-[#16a34a] group-hover:text-white">
                          <unit.icon className="h-6 w-6" />
                        </div>
                      )}
                      <div>
                        <p
                          className={`text-xs font-bold uppercase tracking-[0.09em] ${
                            unit.isAiAgent
                              ? "text-[#4ade80]"
                              : "text-[#38bdf8]"
                          }`}
                        >
                          {unit.role}
                        </p>
                        <h3 className="mt-0.5 text-xl font-bold text-white">
                          {unit.title}
                        </h3>
                      </div>
                    </div>

                    {unit.isAiAgent ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#4ade80]/45 bg-[#22c55e]/20 px-3 py-1 text-[11px] font-semibold text-[#4ade80]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ade80]" />
                        AI Agent · 24/7
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {unit.summary}
                  </p>

                  <div className="mt-5 border-t border-[#12355b]/70 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-slate-400">
                      Core Responsibilities
                    </p>
                    <ul className="mt-3 space-y-2">
                      {unit.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              unit.isAiAgent
                                ? "text-[#4ade80]"
                                : "text-[#38bdf8]"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#12355b]/60 pt-4">
                  {unit.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        unit.isAiAgent
                          ? "border border-[#4ade80]/35 bg-[#22c55e]/15 text-[#86efac]"
                          : "border border-[#12355b] bg-[#061428]/90 text-[#38bdf8]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section
        eyebrow="Purpose & Direction"
        title="Mission &"
        highlight="Vision."
        subtitle="What guides Get World Digital across every AI workflow, automation system, and digital product we ship."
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

        <Reveal delay={180}>
          <div className="mt-10 flex justify-center">
            <Button href="/contact">
              Start Your Project With Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
