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
                  ? "border-[#006466] bg-[#272640]/90 shadow-lg shadow-[#006466]/20"
                  : "border-[#144552]/80 bg-[#212f45]/75 hover:border-[#006466]/60"
                : isOpen
                  ? "border-[#006466]/45 bg-white shadow-lg shadow-[#006466]/[0.08]"
                  : "border-[#144552]/15 bg-white shadow-xs hover:border-[#006466]/30"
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
                  isDark ? "text-white" : "text-[#212f45]"
                }`}
              >
                <HelpCircle
                  className={`h-5 w-5 shrink-0 transition-colors duration-200 ${
                    isOpen
                      ? isDark
                        ? "text-[#2dd4bf]"
                        : "text-[#006466]"
                      : "text-slate-400"
                  }`}
                />
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 bg-[#006466] text-white"
                    : isDark
                      ? "bg-[#1b3a4b] text-[#5eead4]"
                      : "bg-[#e6f3f3] text-[#006466]"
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
                      ? "border-[#144552]/60 text-slate-300"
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
