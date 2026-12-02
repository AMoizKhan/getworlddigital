import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui";
import { services } from "@/data/services";
import { Logo } from "./Logo";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/get-world-digital",
    label: "Follow Get World Digital on LinkedIn",
    svg: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/getworlddigital",
    label: "Follow Get World Digital on Facebook",
    svg: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#12355b]/70 bg-gradient-to-b from-[#071528]/90 via-[#091a30]/95 to-[#0d2340]/95 font-sans backdrop-blur-md">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo showSlogan />
          <p className="max-w-xs text-sm leading-relaxed text-slate-300">
            Automate smarter, scale faster. Intelligent AI agents, CRM
            automation, and modern mobile engineering built for measurable ROI.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="group inline-flex items-center gap-2 rounded-xl border border-[#12355b] bg-[#081629]/85 px-3 py-2 text-xs font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8]/70 hover:bg-[#0284c7]/25 hover:text-[#38bdf8]"
              >
                <span className="text-[#38bdf8] transition-colors group-hover:text-[#4ade80]">
                  {social.svg}
                </span>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-[#38bdf8]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
            Services
          </h3>
          <ul className="space-y-2.5">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-[#38bdf8]"
                >
                  <span>{service.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
            Get In Touch
          </h3>
          <ul className="space-y-3.5 text-sm text-slate-300">
            <li>
              <a
                href="mailto:info@getworlddigital.com"
                className="group flex items-start gap-3 transition-colors hover:text-[#38bdf8]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0284c7]/60 bg-[#0284c7]/25 text-[#38bdf8] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="pt-1 break-all">info@getworlddigital.com</span>
              </a>
            </li>
            <li>
              <a
                href="tel:+17136599748"
                className="group flex items-start gap-3 transition-colors hover:text-[#38bdf8]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0284c7]/60 bg-[#0284c7]/25 text-[#38bdf8] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="pt-1">+1 713 659 9748</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.google.com/maps?cid=9007785866387238106&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 transition-colors hover:text-[#38bdf8]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#16a34a]/80 bg-[#16a34a]/35 text-[#86efac] transition-colors group-hover:bg-[#16a34a] group-hover:text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">View on Google Maps</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-[#12355b]/50 bg-[#040d1b]/60">
        <Container className="flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 GetWorldDigital. All rights reserved.</p>
          <p className="text-slate-400">
            AI Automation · Strategy · Engineering · Growth
          </p>
        </Container>
      </div>
    </footer>
  );
}
