"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import {
  Cloud,
  Layers,
  Monitor,
  Server,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { Reveal, Section } from "@/components/ui";

type TechCategory =
  | "All"
  | "Frontend"
  | "Backend & Data"
  | "Mobile & Cloud"
  | "CMS & Commerce";

type TechItem = {
  name: string;
  slug: string;
  image: string;
  category: Exclude<TechCategory, "All">;
  logoClass?: string;
};

const technologies: TechItem[] = [
  { name: "React", slug: "react", image: "/tech-transparent/react.png", category: "Frontend" },
  {
    name: "Next.js",
    slug: "nextjs",
    image: "/tech-transparent/nextjs.png",
    category: "Frontend",
    logoClass: "brightness-0 invert opacity-95",
  },
  { name: "Angular", slug: "angular", image: "/tech-transparent/angular.png", category: "Frontend" },
  { name: "JavaScript", slug: "javascript", image: "/tech-transparent/javascript.png", category: "Frontend" },
  { name: "HTML5", slug: "html5", image: "/tech-transparent/html5.png", category: "Frontend" },
  { name: "CSS3", slug: "css3", image: "/tech-transparent/css3.png", category: "Frontend" },
  { name: "Node.js", slug: "nodejs", image: "/tech-transparent/nodejs.png", category: "Backend & Data" },
  {
    name: "PHP",
    slug: "php",
    image: "/tech-transparent/php.png",
    category: "Backend & Data",
    logoClass: "brightness-125 contrast-110",
  },
  { name: "MySQL", slug: "mysql", image: "/tech-transparent/mysql.png", category: "Backend & Data", logoClass: "brightness-115" },
  { name: "Flutter", slug: "flutter", image: "/tech-transparent/flutter.png", category: "Mobile & Cloud" },
  {
    name: "AWS",
    slug: "aws",
    image: "/tech-transparent/aws.png",
    category: "Mobile & Cloud",
    logoClass: "brightness-150 contrast-115",
  },
  { name: "Azure", slug: "azure", image: "/tech-transparent/azure.png", category: "Mobile & Cloud" },
  {
    name: "GitHub",
    slug: "github",
    image: "/tech-transparent/github.png",
    category: "Mobile & Cloud",
    logoClass: "brightness-0 invert opacity-95",
  },
  { name: "Shopify", slug: "shopify", image: "/tech-transparent/shopify.png", category: "CMS & Commerce" },
  { name: "WooCommerce", slug: "woocommerce", image: "/tech-transparent/woocommerce.png", category: "CMS & Commerce", logoClass: "brightness-120" },
  { name: "WordPress", slug: "wordpress", image: "/tech-transparent/wordpress.png", category: "CMS & Commerce", logoClass: "brightness-120" },
];

const tabs: { id: TechCategory; label: string; icon: LucideIcon }[] = [
  { id: "All", label: "All Technologies", icon: Layers },
  { id: "Frontend", label: "Frontend", icon: Monitor },
  { id: "Backend & Data", label: "Backend & Data", icon: Server },
  { id: "Mobile & Cloud", label: "Mobile & Cloud", icon: Cloud },
  { id: "CMS & Commerce", label: "CMS & Commerce", icon: ShoppingBag },
];

function buildLoop(items: TechItem[], minHalfCount = 10): TechItem[] {
  const repeats = Math.max(1, Math.ceil(minHalfCount / items.length));
  const half = Array.from({ length: repeats }).flatMap(() => items);
  return [...half, ...half];
}

function TechMarqueeRow({
  items,
  reverse = false,
  duration = 36,
}: {
  items: TechItem[];
  reverse?: boolean;
  duration?: number;
}) {
  const track = buildLoop(items, 10);

  return (
    <div className="relative overflow-hidden py-2.5 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
      <div
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        className={reverse ? "animate-marquee-reverse" : "animate-marquee-slow"}
      >
        {track.map((tech, idx) => (
          <div
            key={`${tech.slug}-${idx}`}
            className="w-40 shrink-0 pr-5 sm:w-44"
          >
            <div className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#144552]/70 bg-[#162336]/55 px-4 py-5 shadow-lg shadow-black/20 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#2dd4bf]/65 hover:bg-[#1e2f49]/75 hover:shadow-xl hover:shadow-[#006466]/25">
              <div className="relative flex h-14 w-14 items-center justify-center bg-transparent">
                <Image
                  src={tech.image}
                  alt={tech.name}
                  width={110}
                  height={110}
                  className={`h-13 w-13 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-115 ${
                    tech.logoClass ?? ""
                  }`}
                />
              </div>
              <p className="mt-3 text-sm font-bold text-white transition-colors duration-200 group-hover:text-[#5eead4]">
                {tech.name}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                {tech.category}
              </p>
              <span
                aria-hidden="true"
                className="absolute inset-x-6 bottom-0 h-[2.5px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-[#006466] via-[#2dd4bf] to-[#4d194d] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Expertise() {
  const [activeTab, setActiveTab] = useState<TechCategory>("All");

  const filtered =
    activeTab === "All"
      ? technologies
      : technologies.filter((tech) => tech.category === activeTab);

  const rowOne = technologies.slice(0, 8);
  const rowTwo = technologies.slice(8);

  return (
    <Section
      id="expertise"
      eyebrow="Technologies & Stack"
      title="Modern languages &"
      highlight="core capabilities."
      subtitle="Battle-tested AI models, frameworks, cloud platforms, and integrations engineered to scale."
      align="center"
      tone="dark"
    >
      {/* Interactive Category Tabs */}
      <Reveal>
        <div
          role="tablist"
          aria-label="Technology categories"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 active:scale-[0.97] ${
                  isActive
                    ? "bg-gradient-to-r from-[#006466] via-[#0b525b] to-[#4d194d] text-white shadow-md shadow-[#006466]/35 ring-1 ring-white/20"
                    : "border border-[#144552] bg-[#162336]/65 text-slate-200 backdrop-blur-sm hover:border-[#2dd4bf]/60 hover:text-[#5eead4]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Continuous Slow Moving Dark Glass Tech Cards */}
      <div key={activeTab} className="space-y-3">
        {activeTab === "All" ? (
          <>
            <TechMarqueeRow items={rowOne} duration={36} />
            <TechMarqueeRow items={rowTwo} reverse duration={40} />
          </>
        ) : (
          <TechMarqueeRow items={filtered} duration={28} />
        )}
      </div>
    </Section>
  );
}
