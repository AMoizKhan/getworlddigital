"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Scale Faster.",
  "AI Chatbots 24/7.",
  "AI Voice Agents.",
  "CRM & Lead Flows.",
  "Mobile Products.",
];

export function HeroTypingText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex];

    // Pause when fully typed before erasing
    if (!isDeleting && charCount === current.length) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), 2100);
      return () => window.clearTimeout(pauseTimer);
    }

    // Move to next phrase once erased
    if (isDeleting && charCount === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }, 280);
      return () => window.clearTimeout(nextTimer);
    }

    const speed = isDeleting ? 42 : 78;
    const stepTimer = window.setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => window.clearTimeout(stepTimer);
  }, [charCount, isDeleting, phraseIndex]);

  const displayed = PHRASES[phraseIndex].slice(0, charCount);

  return (
    <span className="inline-flex min-h-[1.15em] items-center">
      <span className="bg-gradient-to-r from-[#5eead4] via-[#2dd4bf] to-[#d8b4fe] bg-clip-text text-transparent">
        {displayed}
      </span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.92em] w-[3px] animate-pulse rounded-full bg-[#2dd4bf] shadow-[0_0_10px_#2dd4bf]"
      />
    </span>
  );
}
