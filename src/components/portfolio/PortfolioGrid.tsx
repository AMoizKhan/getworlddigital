"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Card } from "@/components/ui";
import { industries, projects } from "@/data/projects";

export function PortfolioGrid() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  const filteredProjects =
    selectedIndustry === "All"
      ? projects
      : projects.filter((project) => project.industry === selectedIndustry);

  const availableIndustries = industries.filter((ind) =>
    projects.some((project) => project.industry === ind)
  );

  return (
    <div className="space-y-10">
      {/* Interactive filter pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {["All", ...availableIndustries].map((industry) => {
          const active = selectedIndustry === industry;
          return (
            <button
              key={industry}
              type="button"
              onClick={() => setSelectedIndustry(industry)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-gradient-to-r from-[#006466] via-[#0b525b] to-[#4d194d] text-white shadow-md shadow-[#006466]/35 ring-1 ring-white/20"
                  : "border border-[#144552] bg-[#1a263b]/80 text-slate-200 backdrop-blur-sm hover:border-[#006466] hover:text-[#5eead4]"
              }`}
            >
              {industry}
            </button>
          );
        })}
      </div>

      {/* Case studies grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <Card
            key={project.slug}
            tone="dark"
            className="flex h-full flex-col overflow-hidden rounded-3xl p-0"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#144552]/70 bg-[#131e30]">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.client}`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#162236]/75 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#2dd4bf]/35 bg-[#131e30]/90 px-3 py-1 text-xs font-semibold text-[#5eead4] shadow-sm backdrop-blur-md">
                  {project.industry}
                </span>
                {project.featured ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#006466] to-[#4d194d] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    Featured
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#d8b4fe]">
                {project.client}
              </p>

              <h2 className="mt-1.5 text-xl font-bold text-white transition-colors group-hover:text-[#5eead4]">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-lg border border-[#144552] bg-[#131e30]/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {service}
                  </span>
                ))}
              </div>

              <div className="mt-5 border-t border-[#144552]/60 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-400">
                  Key Results
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {project.results.map((result) => (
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
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
