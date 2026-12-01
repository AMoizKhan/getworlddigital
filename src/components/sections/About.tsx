import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Handshake,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { Button, Card, Reveal, Section } from "@/components/ui";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Modern AI architectures and automation engineered for scale.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    description: "Clear milestones, honest communication, and zero surprises.",
  },
  {
    icon: BadgeCheck,
    title: "Quality",
    description: "Senior engineering craft across every workflow, API, and UI.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    description: "We stay invested in your ROI well beyond launch day.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Us · Meet Our Founder"
      title="Led by Junaid Zaman,"
      highlight="powered by intelligent AI."
      subtitle="Get World Digital pairs hands-on founder leadership with autonomous AI engineering to help ambitious businesses automate operations and scale faster."
      tone="dark"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Founder Junaid Zaman + AI Bot Companion Showcase */}
        <Reveal className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#12355b]/90 bg-[#081629]/85 p-3.5 shadow-2xl shadow-black/45 backdrop-blur-md">
            {/* Subtle Electric Blue & Neon Green corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-[#0095ff]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-[#22c55e]/20 blur-3xl"
            />

            <div className="relative grid grid-cols-2 gap-3">
              {/* Founder Portrait — Junaid Zaman */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#38bdf8]/30 bg-[#061224]">
                <Image
                  src="/home/founder-junaid-zaman.jpg"
                  alt="Junaid Zaman — Founder and CEO of Get World Digital"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/95 via-[#040d1d]/20 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#38bdf8]/30 bg-[#061428]/88 px-3 py-2.5 backdrop-blur-md">
                  <p className="text-xs font-extrabold tracking-tight text-white sm:text-sm">
                    Junaid Zaman
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#38bdf8]">
                    Founder &amp; CEO
                  </p>
                </div>
              </div>

              {/* AI Bot Companion Visual */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#4ade80]/30 bg-[#061224]">
                <Image
                  src="/home/founder-ai-bot.jpg"
                  alt="Get World Digital futuristic AI Bot automation assistant"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d1d]/95 via-[#040d1d]/15 to-transparent" />
                <div className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[#4ade80]/40 bg-[#061428]/90 px-2.5 py-1 text-[10px] font-semibold text-[#4ade80] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ade80]" />
                  24/7 AI Bot
                </div>
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#4ade80]/30 bg-[#061428]/88 px-3 py-2.5 backdrop-blur-md">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-tight text-white sm:text-sm">
                    <Bot className="h-3.5 w-3.5 text-[#4ade80]" />
                    GWD AI Engine
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#4ade80]">
                    Chat · Voice · Workflows
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Founder Bio & Core Values */}
        <div className="space-y-6 lg:col-span-6">
          <Reveal delay={80}>
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                Founded by{" "}
                <strong className="font-bold text-white">Junaid Zaman</strong>,
                Get World Digital was built on one practical belief: businesses
                grow fastest when senior human strategy works hand-in-hand with
                purpose-built AI bots and automation systems.
              </p>
              <p>
                With{" "}
                <strong className="font-semibold text-[#38bdf8]">
                  5+ years of hands-on experience
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#4ade80]">
                  150+ projects delivered
                </strong>
                , Junaid leads our engineering team in building reliable AI
                chatbots, voice receptionists, CRM pipelines, and mobile
                applications that run 24/7 with measurable business ROI.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value, idx) => (
              <Reveal key={value.title} delay={120 + idx * 65}>
                <Card tone="dark" className="h-full p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284c7]/50 bg-[#0284c7]/20 text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#0284c7] group-hover:to-[#16a34a] group-hover:text-white">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {value.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal delay={320}>
            <div className="pt-1">
              <Button href="/about" variant="ghost">
                About Get World Digital
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
