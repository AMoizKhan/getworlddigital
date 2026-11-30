import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Users,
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

const teamAvatars = [
  "/testimonials/client-1.webp",
  "/testimonials/client-2.webp",
  "/testimonials/client-4.webp",
  "/testimonials/client-5.webp",
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Us"
      title="Real people building"
      highlight="intelligent AI systems."
      subtitle="Get World Digital unites senior AI engineers, product designers, and automation strategists to help ambitious companies work smarter and scale faster."
      tone="dark"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Authentic People & Team Collaboration Photography */}
        <Reveal className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-3xl border border-[#144552]/80 bg-[#1a263b]/80 p-3 shadow-2xl shadow-black/40 backdrop-blur-md transition-all duration-500 hover:border-[#006466]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#131e30]">
              <Image
                src="/home/about-team-people.jpg"
                alt="Get World Digital senior AI engineers and strategists collaborating in the office"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131c2e]/85 via-[#131c2e]/15 to-transparent" />

              {/* Floating human team trust bar */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#131d2f]/85 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {teamAvatars.map((src, idx) => (
                      <div
                        key={src}
                        className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#131d2f]"
                      >
                        <Image
                          src={src}
                          alt={`Team specialist ${idx + 1}`}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Dedicated Senior Pod
                    </p>
                    <p className="text-[11px] text-[#5eead4]">
                      AI · Engineering · Product Design
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#006466]/60 bg-[#006466]/30 px-3 py-1 text-[11px] font-semibold text-[#5eead4]">
                  <Users className="h-3.5 w-3.5" />
                  120+ Global Clients
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Copy + core values */}
        <div className="space-y-6 lg:col-span-6">
          <Reveal delay={80}>
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                Behind every AI agent, voice receptionist, and automated CRM we
                ship is an experienced human engineering team obsessed with
                reliability, speed, and measurable business outcomes.
              </p>
              <p>
                From your first discovery session through launch and continuous
                optimization, you collaborate directly with senior builders—never
                outsourced ticket queues.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value, idx) => (
              <Reveal key={value.title} delay={120 + idx * 65}>
                <Card tone="dark" className="h-full p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#006466]/50 bg-[#006466]/25 text-[#5eead4] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#006466] group-hover:text-white">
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
                Meet Our Full Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
