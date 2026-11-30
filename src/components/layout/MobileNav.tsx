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
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#144552] bg-[#212f45]/85 text-white backdrop-blur-md transition-colors hover:border-[#006466] hover:text-[#5eead4]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="fixed inset-x-0 top-[76px] z-50 max-h-[calc(100vh-76px)] overflow-y-auto border-t border-[#144552] bg-[#1a2436]/98 px-4 pb-6 pt-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:px-6">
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
                        ? "bg-[#006466]/30 text-[#5eead4]"
                        : "text-slate-100 hover:bg-[#272640]"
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
                  className="overflow-hidden rounded-xl border border-[#144552]/70 bg-[#212f45]/70"
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    aria-expanded={isExpanded}
                    className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      active ? "text-[#5eead4]" : "text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-[#5eead4]" : ""
                      }`}
                    />
                  </button>

                  {isExpanded ? (
                    <div className="space-y-1 border-t border-[#144552]/60 px-2 pb-2.5 pt-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                            pathname === child.href
                              ? "bg-[#006466]/30 font-semibold text-[#5eead4]"
                              : "text-slate-200 hover:bg-[#272640]"
                          }`}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#144552] bg-[#1b3a4b] text-[#5eead4]">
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
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#5eead4] hover:bg-[#006466]/25"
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

          <div className="mt-5 border-t border-[#144552]/70 pt-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#006466] via-[#0b525b] to-[#4d194d] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#006466]/30 transition hover:from-[#065a60] hover:to-[#3e1f47]"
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
