import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui";
import { services } from "@/data/services";
import { Logo } from "./Logo";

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
    <footer className="border-t border-[#144552]/70 bg-gradient-to-b from-[#1a2436]/90 via-[#212f45]/95 to-[#272640]/95 font-sans backdrop-blur-md">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo showSlogan />
          <p className="max-w-xs text-sm leading-relaxed text-slate-300">
            Automate smarter, scale faster. Intelligent AI agents, CRM
            automation, and modern mobile engineering built for measurable ROI.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#5eead4]">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-[#5eead4]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#5eead4]">
            Services
          </h3>
          <ul className="space-y-2.5">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-[#5eead4]"
                >
                  <span>{service.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#5eead4]">
            Get In Touch
          </h3>
          <ul className="space-y-3.5 text-sm text-slate-300">
            <li>
              <a
                href="mailto:info@getworlddigital.com"
                className="group flex items-start gap-3 transition-colors hover:text-[#5eead4]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#006466]/60 bg-[#006466]/25 text-[#5eead4] transition-colors group-hover:bg-[#006466] group-hover:text-white">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="pt-1 break-all">info@getworlddigital.com</span>
              </a>
            </li>
            <li>
              <a
                href="tel:+17136599748"
                className="group flex items-start gap-3 transition-colors hover:text-[#5eead4]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#006466]/60 bg-[#006466]/25 text-[#5eead4] transition-colors group-hover:bg-[#006466] group-hover:text-white">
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
                className="group flex items-start gap-3 transition-colors hover:text-[#5eead4]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#4d194d]/80 bg-[#4d194d]/35 text-[#e9d5ff] transition-colors group-hover:bg-[#4d194d] group-hover:text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">View on Google Maps</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-[#144552]/50 bg-[#141c2c]/60">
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
