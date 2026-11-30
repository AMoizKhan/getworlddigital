import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button, Card, Reveal, Section } from "@/components/ui";
import { getFeaturedProjects } from "@/data/projects";

export function Portfolio() {
  const featured = getFeaturedProjects();

  return (
    <Section
      id="portfolio"
      eyebrow="Selected Work"
      title="Featured"
      highlight="case studies."
      subtitle="Real digital transformations and measurable client results across web, mobile, AI, and CRM systems."
      tone="dark"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 80}>
            <Card tone="dark" className="flex h-full flex-col overflow-hidden rounded-3xl p-0">
              {/* Project thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#144552]/70 bg-[#131e30]">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.client}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#162236]/75 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#2dd4bf]/35 bg-[#131e30]/90 px-3 py-1 text-xs font-semibold text-[#5eead4] shadow-sm backdrop-blur-md">
                    {project.industry}
                  </span>
                </div>
                <Link
                  href="/portfolio"
                  aria-label={`View ${project.title}`}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#131e30]/90 text-white opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:bg-[#006466]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#d8b4fe]">
                  {project.client}
                </p>

                <h3 className="mt-1.5 text-xl font-bold text-white transition-colors group-hover:text-[#5eead4]">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#144552]/60 pt-4">
                  {project.results.slice(0, 2).map((result) => (
                    <li
                      key={result}
                      className="flex items-start gap-2 text-sm font-medium text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2dd4bf]" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal delay={180}>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#144552]/80 bg-[#1a263b]/80 px-6 py-5 shadow-lg shadow-black/25 backdrop-blur-md sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#006466]/50 bg-[#006466]/25 text-[#5eead4]">
              <Sparkles className="h-4 w-4" />
            </span>
            <p>
              Looking for a specific industry?{" "}
              <Link
                href="/portfolio"
                className="font-semibold text-[#5eead4] hover:underline"
              >
                Browse the full portfolio
              </Link>
              .
            </p>
          </div>
          <Button href="/portfolio" variant="primary" className="py-2.5">
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
