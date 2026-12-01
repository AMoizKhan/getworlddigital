"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { ServiceIcon, SolutionIcon } from "@/components/ui";
import { type NavItem } from "./NavLinks";

export function MobileNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleGroup = (label: string) => {
    setExpanded((current) => (current === label ? null : label));
  };

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#12355b] bg-[#091a30]/85 text-white backdrop-blur-md transition-colors hover:border-[#0284c7] hover:text-[#38bdf8]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="fixed inset-x-0 top-[76px] z-50 max-h-[calc(100vh-76px)] overflow-y-auto border-t border-[#12355b] bg-[#071528]/98 px-4 pb-6 pt-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:px-6">
          <nav aria-label="Mobile navigation" className="space-y-1.5">
            {items.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#0284c7]/30 text-[#38bdf8]"
                        : "text-slate-100 hover:bg-[#0d2340]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isExpanded = expanded === item.label;
              return (
                <div
                  key={item.label}
                  className="overflow-hidden rounded-xl border border-[#12355b]/70 bg-[#091a30]/70"
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    aria-expanded={isExpanded}
                    className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      active ? "text-[#38bdf8]" : "text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-[#38bdf8]" : ""
                      }`}
                    />
                  </button>

                  {isExpanded ? (
                    <div className="space-y-1 border-t border-[#12355b]/60 px-2 pb-2.5 pt-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                            pathname === child.href
                              ? "bg-[#0284c7]/30 font-semibold text-[#38bdf8]"
                              : "text-slate-200 hover:bg-[#0d2340]"
                          }`}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#12355b] bg-[#0d2542] text-[#38bdf8]">
                            {child.kind === "service" ? (
                              <ServiceIcon slug={child.slug} className="h-4 w-4" />
                            ) : (
                              <SolutionIcon slug={child.slug} className="h-4 w-4" />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold text-white">
                              {child.label}
                            </span>
                            <span className="block truncate text-xs text-slate-400">
                              {child.description}
                            </span>
                          </span>
                        </Link>
                      ))}
                      {item.footerLabel ? (
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#38bdf8] hover:bg-[#0284c7]/25"
                        >
                          <span>{item.footerLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="mt-5 border-t border-[#12355b]/70 pt-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0284c7] via-[#0d9488] to-[#16a34a] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0284c7]/30 transition hover:from-[#0369a1] hover:to-[#15803d]"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
