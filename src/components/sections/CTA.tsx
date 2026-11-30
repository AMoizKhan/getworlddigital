"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Button,
  Container,
  Reveal,
  ServiceSelect,
  useToast,
} from "@/components/ui";

const perks = [
  "Scoped AI roadmap & clear timeline within 24 hours",
  "Direct access to senior AI & full-stack engineers",
  "Free 20-minute automation audit — zero obligation",
];

type BannerErrors = {
  name?: string;
  email?: string;
  service?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function CTA() {
  const toast = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<BannerErrors>({});

  const validate = (): BannerErrors => {
    const next: BannerErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Please enter a valid work email.";
    }
    if (!service) {
      next.service = "Please choose a service.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErr = Object.values(validationErrors)[0];
      toast.warning("Please complete the form", firstErr);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          source: "home-banner",
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        fieldErrors?: BannerErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          toast.warning(
            "Validation Error",
            Object.values(data.fieldErrors)[0] ?? data.error
          );
        } else {
          toast.error(
            "Request Failed",
            data.error ?? "Unable to submit right now. Please try again."
          );
        }
        return;
      }

      setSubmitted(true);
      toast.success(
        "Consultation Requested!",
        `Thanks ${name.trim()}! We'll reach out to ${email.trim()} shortly.`
      );
    } catch {
      toast.error(
        "Network Error",
        "Could not submit your request. Please call +1 713 659 9748 or try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setService("");
    setErrors({});
    setSubmitted(false);
  };

  const getInputClasses = (hasError?: string) =>
    `w-full rounded-xl border bg-[#0f1826]/85 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition-all duration-200 ${
      hasError
        ? "border-rose-400 focus:border-rose-400 focus:ring-4 focus:ring-rose-500/15"
        : "border-[#144552] focus:border-[#2dd4bf] focus:bg-[#0f1826] focus:ring-4 focus:ring-[#006466]/30"
    }`;

  return (
    <section id="contact-banner" className="bg-transparent py-18 sm:py-22">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl border border-[#006466]/55 bg-[#162236]/90 shadow-2xl shadow-black/45">
            {/* Ambient Teal -> Space Indigo -> Deep Purple AI vector wave */}
            <Image
              src="/home/cta-banner-ai.svg"
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="-z-10 object-cover object-center opacity-90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-[#4d194d]/50 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-[#006466]/45 blur-3xl"
            />

            <div className="grid items-center gap-10 p-7 sm:p-11 lg:grid-cols-12 lg:gap-12 lg:p-14">
              {/* Left side: Executive Value Prop & Rich Direct Contact Cards */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/40 bg-[#006466]/35 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5eead4] backdrop-blur-sm">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#2dd4bf]" />
                    Avg. Response Under 2 Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#5eead4]" />
                    NDA Protected
                  </span>
                </div>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
                  Ready to automate workflows &amp;{" "}
                  <span className="bg-gradient-to-r from-[#5eead4] via-[#2dd4bf] to-[#e9d5ff] bg-clip-text text-transparent">
                    scale faster?
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
                  Tell us what slows your team down—missed calls, manual CRM
                  entry, or slow follow-ups—and our senior AI architects will
                  map out a high-ROI automation plan.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm font-medium text-slate-100">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2dd4bf]" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive Direct Contact Tiles */}
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a
                    href="mailto:info@getworlddigital.com"
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#111c2d]/70 px-4 py-3.5 backdrop-blur-md transition-all duration-200 hover:border-[#2dd4bf]/60 hover:bg-[#14253b]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#006466]/40 text-[#5eead4] transition-colors group-hover:bg-[#006466] group-hover:text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Email Us
                      </p>
                      <p className="truncate text-sm font-semibold text-white group-hover:text-[#5eead4]">
                        info@getworlddigital.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+17136599748"
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#111c2d]/70 px-4 py-3.5 backdrop-blur-md transition-all duration-200 hover:border-[#2dd4bf]/60 hover:bg-[#14253b]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4d194d]/50 text-[#e9d5ff] transition-colors group-hover:bg-[#4d194d] group-hover:text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Call Direct
                      </p>
                      <p className="truncate text-sm font-semibold text-white group-hover:text-[#5eead4]">
                        +1 713 659 9748
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Right side: Sleek Dark-Glass Quick Consultation Form */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#2dd4bf]/25 bg-[#111b2c]/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-7">
                  {submitted ? (
                    <div className="flex flex-col items-center py-6 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#006466] to-[#4d194d] text-white shadow-lg shadow-[#006466]/40">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h3 className="text-lg font-bold text-white">
                        Consultation Requested!
                      </h3>
                      <p className="mt-2 text-sm text-slate-300">
                        Thanks{name ? `, ${name}` : ""}! We&apos;ve received
                        your request and will reach out to{" "}
                        <span className="font-semibold text-[#5eead4]">
                          {email}
                        </span>{" "}
                        within one business day.
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                        <Button
                          variant="ghost"
                          onClick={handleReset}
                          className="px-4 py-2 text-xs"
                        >
                          Send Another
                        </Button>
                        <Button
                          href="/contact"
                          variant="primary"
                          className="px-4 py-2 text-xs"
                        >
                          Full Project Brief
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-white">
                            Book a Free Strategy Call
                          </h3>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                            <Clock className="h-3.5 w-3.5 text-[#2dd4bf]" />
                            Takes under 30 seconds
                          </p>
                        </div>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#006466]/50 bg-[#006466]/25 text-[#5eead4]">
                          <Sparkles className="h-4 w-4" />
                        </span>
                      </div>

                      <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-5 space-y-3.5"
                      >
                        <div>
                          <label htmlFor="cta-name" className="sr-only">
                            Your Name
                          </label>
                          <input
                            id="cta-name"
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name)
                                setErrors((p) => ({ ...p, name: undefined }));
                            }}
                            placeholder="Your full name"
                            aria-invalid={Boolean(errors.name)}
                            className={getInputClasses(errors.name)}
                          />
                          {errors.name ? (
                            <p className="mt-1 text-xs font-medium text-rose-400">
                              {errors.name}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="cta-email" className="sr-only">
                            Work Email
                          </label>
                          <input
                            id="cta-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email)
                                setErrors((p) => ({ ...p, email: undefined }));
                            }}
                            placeholder="Work email address"
                            aria-invalid={Boolean(errors.email)}
                            className={getInputClasses(errors.email)}
                          />
                          {errors.email ? (
                            <p className="mt-1 text-xs font-medium text-rose-400">
                              {errors.email}
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="cta-service" className="sr-only">
                            Service Needed
                          </label>
                          <ServiceSelect
                            id="cta-service"
                            tone="dark"
                            value={service}
                            onChange={(val) => {
                              setService(val);
                              if (errors.service)
                                setErrors((p) => ({
                                  ...p,
                                  service: undefined,
                                }));
                            }}
                            placeholder="What do you want to automate?"
                            otherLabel="Custom AI Project / Other"
                            otherValue="custom"
                            hasError={Boolean(errors.service)}
                          />
                          {errors.service ? (
                            <p className="mt-1 text-xs font-medium text-rose-400">
                              {errors.service}
                            </p>
                          ) : null}
                        </div>

                        <Button
                          type="submit"
                          className={`w-full py-3.5 ${
                            submitting ? "pointer-events-none opacity-80" : ""
                          }`}
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Sending Request...
                            </>
                          ) : (
                            <>
                              Request Free Consultation
                              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </>
                          )}
                        </Button>
                      </form>

                      <p className="mt-4 text-center text-xs text-slate-400">
                        Need to share full project details?{" "}
                        <Link
                          href="/contact"
                          className="font-semibold text-[#5eead4] hover:underline"
                        >
                          Open contact page
                        </Link>
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
