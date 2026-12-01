"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

type ServiceSelectProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  otherLabel?: string;
  otherValue?: string;
  hasError?: boolean;
  tone?: "light" | "dark";
};

export function ServiceSelect({
  id,
  value,
  onChange,
  placeholder = "Select a service",
  otherLabel = "Other / Custom Solution",
  otherValue = "other",
  hasError = false,
  tone = "light",
}: ServiceSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDark = tone === "dark";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedService = services.find((item) => item.slug === value);
  const isOtherSelected = value === otherValue;

  const displayLabel = selectedService
    ? selectedService.title
    : isOtherSelected
      ? otherLabel
      : placeholder;

  const selectOption = (nextVal: string) => {
    onChange(nextVal);
    setOpen(false);
  };

  const listboxId = `${id ?? "service"}-listbox`;

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-invalid={hasError}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm outline-none transition-all duration-200 ${
          isDark
            ? hasError
              ? "border-rose-400 bg-[#0f1826]/85 text-white focus:border-rose-400 focus:ring-4 focus:ring-rose-500/15"
              : open
                ? "border-[#4ade80] bg-[#0f1826] text-white ring-4 ring-[#0284c7]/30"
                : "border-[#12355b] bg-[#0f1826]/80 text-white hover:border-[#0284c7] focus:border-[#4ade80] focus:ring-4 focus:ring-[#0284c7]/25"
            : hasError
              ? "border-rose-400 bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10"
              : open
                ? "border-[#0284c7] bg-white ring-4 ring-[#0284c7]/14"
                : "border-slate-200 bg-white hover:border-[#0284c7]/55 focus:border-[#0284c7] focus:ring-4 focus:ring-[#0284c7]/14"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {selectedService ? (
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                isDark
                  ? "bg-[#0284c7]/35 text-[#38bdf8]"
                  : "bg-[#e6f3f3] text-[#0284c7]"
              }`}
            >
              <ServiceIcon slug={selectedService.slug} className="h-3.5 w-3.5" />
            </span>
          ) : isOtherSelected ? (
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                isDark
                  ? "bg-[#16a34a]/50 text-[#86efac]"
                  : "bg-[#f5e8f5] text-[#16a34a]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
            </span>
          ) : null}
          <span
            className={`truncate ${
              selectedService || isOtherSelected
                ? isDark
                  ? "font-medium text-white"
                  : "font-medium text-[#091a30]"
                : "text-slate-400"
            }`}
          >
            {displayLabel}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            open ? (isDark ? "rotate-180 text-[#38bdf8]" : "rotate-180 text-[#0284c7]") : ""
          }`}
        />
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          className={`absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border p-1.5 shadow-2xl ${
            isDark
              ? "border-[#12355b] bg-[#1a2538]/98 shadow-black/60 backdrop-blur-xl"
              : "border-[#12355b]/20 bg-white shadow-[#091a30]/20"
          }`}
        >
          {services.map((item) => {
            const active = value === item.slug;
            return (
              <li key={item.slug} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => selectOption(item.slug)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                    isDark
                      ? active
                        ? "bg-[#0284c7]/35 font-semibold text-[#38bdf8]"
                        : "text-slate-200 hover:bg-[#0d2340]"
                      : active
                        ? "bg-[#e6f3f3] font-semibold text-[#0284c7]"
                        : "text-[#091a30] hover:bg-[#f2f9f9]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isDark
                          ? active
                            ? "border-[#0284c7] bg-[#0284c7] text-white"
                            : "border-[#12355b] bg-[#091a30] text-[#38bdf8]"
                          : active
                            ? "border-[#0284c7] bg-[#0284c7] text-white"
                            : "border-[#0284c7]/25 bg-white text-[#0284c7]"
                      }`}
                    >
                      <ServiceIcon slug={item.slug} className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate">{item.title}</span>
                  </span>
                  {active ? (
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        isDark ? "text-[#38bdf8]" : "text-[#16a34a]"
                      }`}
                    />
                  ) : null}
                </button>
              </li>
            );
          })}

          <li
            role="option"
            aria-selected={isOtherSelected}
            className={`mt-1 border-t pt-1 ${
              isDark ? "border-[#12355b]/70" : "border-slate-100"
            }`}
          >
            <button
              type="button"
              onClick={() => selectOption(otherValue)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                isDark
                  ? isOtherSelected
                    ? "bg-[#16a34a]/45 font-semibold text-[#86efac]"
                    : "text-slate-200 hover:bg-[#0c2b35]/70"
                  : isOtherSelected
                    ? "bg-[#f6ebf6] font-semibold text-[#16a34a]"
                    : "text-[#091a30] hover:bg-[#faf4fa]"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isDark
                      ? isOtherSelected
                        ? "border-[#16a34a] bg-[#16a34a] text-white"
                        : "border-[#16a34a]/60 bg-[#0c2b35] text-[#86efac]"
                      : isOtherSelected
                        ? "border-[#16a34a] bg-[#16a34a] text-white"
                        : "border-[#16a34a]/25 bg-white text-[#16a34a]"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="truncate">{otherLabel}</span>
              </span>
              {isOtherSelected ? (
                <Check
                  className={`h-4 w-4 shrink-0 ${
                    isDark ? "text-[#86efac]" : "text-[#16a34a]"
                  }`}
                />
              ) : null}
            </button>
          </li>
        </ul>
      ) : null}
    </div>
  );
}
