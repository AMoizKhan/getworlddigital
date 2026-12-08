import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Card, Container, Reveal, Section } from "@/components/ui";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Get World Digital — info@getworlddigital.com, +1 713 659 9748, interactive map, and project inquiry form.",
};

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps?cid=9007785866387238106&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?cid=9007785866387238106&output=embed";

const LINKEDIN_URL = "https://www.linkedin.com/company/get-world-digital";
const FACEBOOK_URL = "https://www.facebook.com/getworlddigital";
const INSTAGRAM_URL =
  "https://www.instagram.com/getworlddigital?evlk=MXhhZ283M29taHVnZw==";

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-transparent py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0284c7]/60 bg-[#0284c7]/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#38bdf8] backdrop-blur-sm">
              <MessageSquare className="h-3.5 w-3.5" />
              Get In Touch
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12355b] bg-[#081629]/80 px-3.5 py-1.5 text-[11px] font-semibold text-slate-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#4ade80]" />
              Avg. Response Under 2 Hours
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let&apos;s build &amp; automate your{" "}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#22d3ee] to-[#4ade80] bg-clip-text text-transparent">
              next AI project.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Reach us directly by email or phone, explore our location on Google
            Maps, or send a quick project brief below to book your free strategy
            consultation.
          </p>
        </Container>
      </section>

      <Section
        eyebrow="Direct Contact"
        title="Get in touch &"
        highlight="inquiry form."
        subtitle="Tell us what you want to automate or build and our senior architects will respond with a tailored plan."
        tone="dark"
      >
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Details Column */}
          <div className="space-y-4 lg:col-span-2">
            <Reveal delay={0}>
              <a href="mailto:info@getworlddigital.com" className="block">
                <Card tone="dark" className="flex items-start gap-4 rounded-2xl p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">Email</p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-[#38bdf8]">
                      info@getworlddigital.com
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      We respond within 24 hours
                    </p>
                  </div>
                </Card>
              </a>
            </Reveal>

            <Reveal delay={70}>
              <a href="tel:+17136599748" className="block">
                <Card tone="dark" className="flex items-start gap-4 rounded-2xl p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0284c7] group-hover:text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Phone</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#38bdf8]">
                      +1 713 659 9748
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Mon–Fri, 9:00 AM – 6:00 PM CST
                    </p>
                  </div>
                </Card>
              </a>
            </Reveal>

            <Reveal delay={140}>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card tone="dark" className="flex items-start gap-4 rounded-2xl p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#16a34a]/70 bg-[#16a34a]/35 text-[#86efac] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#16a34a] group-hover:text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-white">Our Location</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-300">
                      Get World Digital
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#38bdf8]">
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Card>
              </a>
            </Reveal>

            <Reveal delay={210}>
              <Card
                tone="dark"
                interactive={false}
                className="rounded-2xl border-[#0284c7]/45 bg-gradient-to-br from-[#081629]/90 via-[#091a30]/85 to-[#0c2b35]/85 p-6"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                  <Clock className="h-4 w-4 text-[#4ade80]" />
                  Fast Discovery Turnaround
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Every inquiry is reviewed directly by a senior automation
                  strategist so you receive actionable next steps—not an
                  automated script.
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-xs font-semibold text-[#38bdf8]">
                  <ShieldCheck className="h-4 w-4" />
                  100% Confidential · NDA Available
                </div>

                <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Get World Digital on LinkedIn"
                    title="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#12355b] bg-[#061428]/90 text-[#38bdf8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0284c7]/25 hover:text-[#4ade80]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Get World Digital on Facebook"
                    title="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#12355b] bg-[#061428]/90 text-[#38bdf8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4ade80] hover:bg-[#0284c7]/25 hover:text-[#4ade80]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Get World Digital on Instagram"
                    title="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#12355b] bg-[#061428]/90 text-[#38bdf8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#0284c7]/25 hover:text-[#4ade80]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                    </svg>
                  </a>
                </div>
              </Card>
            </Reveal>
          </div>

          {/* Inquiry Form Column */}
          <Reveal delay={100} className="lg:col-span-3">
            <Card
              tone="dark"
              interactive={false}
              className="rounded-3xl border-[#0284c7]/45 bg-[#152033]/90 p-7 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8"
            >
              <h2 className="text-xl font-bold text-white">
                Send a Project Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                Share a few details and we&apos;ll follow up to schedule your
                free strategy consultation.
              </p>
              <ContactForm />
            </Card>
          </Reveal>
        </div>

        {/* Integrated Interactive Google Map */}
        <Reveal delay={140}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#12355b]/80 bg-[#081629]/85 shadow-2xl shadow-black/35 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12355b]/70 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0284c7]/55 bg-[#0284c7]/25 text-[#38bdf8]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Find Get World Digital on Google Maps
                  </h3>
                  <p className="text-xs text-slate-400">
                    Interactive location map &amp; directions
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0284c7]/55 bg-[#0284c7]/20 px-4 py-2 text-xs font-semibold text-[#38bdf8] transition-colors hover:bg-[#0284c7] hover:text-white"
              >
                Open Full Map
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative h-[360px] w-full sm:h-[420px]">
              <iframe
                title="Get World Digital Google Map Location"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
