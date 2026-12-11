"use client";

import React, { useEffect, useRef, useState } from "react";
import { Reveal, TitleReveal } from "./Reveal";
import { JOURNEY_STEPS } from "../lib/data";

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, (viewportHeight * 0.75 - rect.top) / rect.height)
      );
      setLineProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pt-24 pb-12">
      <TitleReveal text="The path so far." className="mb-14" />

      <div ref={containerRef} className="relative max-w-[760px] ml-1">
        {/* Scroll-drawn vertical timeline line */}
        <div
          style={{
            transform: `scaleY(${lineProgress})`,
            transformOrigin: "top",
          }}
          className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-[var(--rust-fg)]/45 pointer-events-none transition-transform duration-150 ease-out motion-reduce:!scale-y-100"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {JOURNEY_STEPS.map((step, index) => (
            <Reveal key={step.phase} delayMs={index * 80} variant="left">
              <div className="group relative pl-12">
                {/* Pop-in node */}
                <span
                  className="absolute left-[4px] top-4 w-[16px] h-[16px] rounded-full bg-[var(--bg2)] border-2 border-[var(--ink)] transition-colors duration-200 group-hover:bg-[var(--acc)]"
                  aria-hidden="true"
                />

                <div className="poster-card rounded-2xl bg-[var(--bg2)] text-[var(--fg)] p-5 sm:p-6">
                  <small className="inline-block font-mono text-[11px] font-bold bg-[var(--bg)] border border-[var(--ink)] text-[var(--acc)] px-2.5 py-0.5 rounded-full tracking-[0.1em] uppercase mb-2">
                    {step.phase}
                  </small>
                  <h3 className="font-display text-xl sm:text-[22px] text-[var(--fg)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[var(--mut)] text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
