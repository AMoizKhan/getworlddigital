import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, Eye, Sparkles, Users } from "lucide-react";
import { Button, Card, Container, Reveal, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GetWorldDigital — our mission, vision, and team overview.",
};

const team = [
  {
    name: "Alex Rivera",
    role: "Founder & Strategy",
    avatar: "/testimonials/client-2.webp",
  },
  {
    name: "Morgan Lee",
    role: "Head of Design",
    avatar: "/testimonials/client-1.webp",
  },
  {
    name: "Jordan Blake",
    role: "Engineering Lead",
    avatar: "/testimonials/client-5.webp",
  },
  {
    name: "Casey Nguyen",
    role: "Growth Marketing",
    avatar: "/testimonials/client-6.webp",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-transparent py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#006466]/60 bg-[#006466]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5eead4] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                About Us · Innovate · Automate · Grow
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Real people building AI systems that move businesses{" "}
                <span className="bg-gradient-to-r from-[#5eead4] via-[#2dd4bf] to-[#d8b4fe] bg-clip-text text-transparent">
                  forward.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                We bring strategy, AI automation, modern engineering, and growth
                marketing together under one roof so ambitious teams can ship
                faster and scale with confidence.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/contact">
                  Work With Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="/services" variant="ghost">
                  Explore Services
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-3xl border border-[#144552]/80 bg-[#1a263b]/80 p-3 shadow-2xl shadow-black/40 backdrop-blur-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#131e30]">
                  <Image
                    src="/home/about-team-people.jpg"
                    alt="Get World Digital senior engineering and AI strategy team collaborating"
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Purpose & Direction"
        title="Mission &"
        highlight="Vision."
        subtitle="What guides every AI workflow and digital product we engineer for clients worldwide."
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card tone="dark" className="h-full p-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#006466]/55 bg-[#006466]/25 text-[#5eead4] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#006466] group-hover:text-white">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Help organizations launch and scale AI &amp; digital products
                that create measurable business impact through craft, clarity,
                and collaboration.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={90}>
            <Card tone="dark" className="h-full p-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#4d194d]/70 bg-[#4d194d]/35 text-[#e9d5ff] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#4d194d] group-hover:text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Become the trusted AI &amp; digital partner for ambitious brands
                that want strategy, design, engineering, and growth in one
                accountable team.
              </p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Leadership"
        title="Meet the"
        highlight="core team."
        subtitle="Senior strategists, designers, engineers, and marketers focused on your outcomes."
        align="center"
        tone="dark"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 75}>
              <Card tone="dark" className="h-full p-7 text-center">
                <div className="relative mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full shadow-lg shadow-black/40 ring-2 ring-[#2dd4bf]/50 transition-transform duration-300 group-hover:scale-105 group-hover:ring-[#2dd4bf]">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <p className="text-base font-bold text-white">{member.name}</p>
                <p className="mt-1 text-sm font-medium text-[#5eead4]">
                  {member.role}
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#144552] bg-[#1b3a4b]/70 px-3 py-1 text-xs font-medium text-slate-300">
                  <Users className="h-3.5 w-3.5 text-[#5eead4]" />
                  Delivery Lead
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={220}>
          <div className="mt-10 flex justify-center">
            <Button href="/contact">
              Work With Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
