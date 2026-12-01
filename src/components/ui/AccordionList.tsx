"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

type FAQEntry = {
  question: string;
  answer: string;
};

export function AccordionList({
  items,
  tone = "light",
}: {
  items: FAQEntry[];
  tone?: "light" | "dark";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = tone === "dark";

  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
              isDark
                ? isOpen
                  ? "border-[#0284c7] bg-[#0d2340]/90 shadow-lg shadow-[#0284c7]/20"
                  : "border-[#12355b]/80 bg-[#091a30]/75 hover:border-[#0284c7]/60"
                : isOpen
                  ? "border-[#0284c7]/45 bg-white shadow-lg shadow-[#0284c7]/[0.08]"
                  : "border-[#12355b]/15 bg-white shadow-xs hover:border-[#0284c7]/30"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span
                className={`flex items-center gap-3 text-base font-semibold ${
                  isDark ? "text-white" : "text-[#091a30]"
                }`}
              >
                <HelpCircle
                  className={`h-5 w-5 shrink-0 transition-colors duration-200 ${
                    isOpen
                      ? isDark
                        ? "text-[#4ade80]"
                        : "text-[#0284c7]"
                      : "text-slate-400"
                  }`}
                />
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 bg-[#0284c7] text-white"
                    : isDark
                      ? "bg-[#0d2542] text-[#38bdf8]"
                      : "bg-[#e6f3f3] text-[#0284c7]"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`border-t px-6 pb-5 pt-4 pl-14 text-sm leading-relaxed ${
                    isDark
                      ? "border-[#12355b]/60 text-slate-300"
                      : "border-slate-100 text-slate-600"
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
