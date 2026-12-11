"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { CodePlayground } from "./CodePlayground";
import { PROFILE_DATA } from "../lib/data";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = heroRef.current;
        if (!el) return;
        const y = window.scrollY;
        if (y < 1400) {
          el.style.setProperty("--sy", String(y));
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      style={{ "--sy": 0 } as React.CSSProperties}
      className="relative min-h-[100svh] flex items-center pt-[130px] pb-24 bg-[var(--mustard)] text-[var(--mustard-fg)] border-b-2 border-[var(--ink)] overflow-hidden"
    >
      {/* 1970s Geometric Concentric Rainbow Arcs */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -right-24 -bottom-24 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] pointer-events-none opacity-85"
        aria-hidden="true"
      >
        <circle cx="520" cy="520" r="460" fill="none" stroke="var(--rust)" strokeWidth="42" />
        <circle cx="520" cy="520" r="395" fill="none" stroke="var(--orange)" strokeWidth="42" />
        <circle cx="520" cy="520" r="330" fill="none" stroke="var(--bg2)" strokeWidth="42" />
        <circle cx="520" cy="520" r="265" fill="none" stroke="var(--blue)" strokeWidth="42" />
        <circle cx="520" cy="520" r="200" fill="var(--ink)" />
      </svg>

      <div
        style={{
          transform: "translateY(calc(var(--sy, 0) * -0.06px))",
          opacity: "max(0.55, calc(1 - var(--sy, 0) / 1200))",
        }}
        className="max-w-[1180px] w-full mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-12 items-center motion-reduce:!transform-none motion-reduce:!opacity-100"
      >
        <div>
          {/* Headline */}
          <Reveal delayMs={70}>
            <h1 className="font-display text-[clamp(40px,5.6vw,74px)] leading-[1.04] text-balance">
              Building Digital{" "}
              <span className="text-[var(--acc)] block">Experiences</span> Through{" "}
              <em className="not-italic text-[var(--blue)] underline decoration-4 underline-offset-8">
                Code.
              </em>
            </h1>
          </Reveal>

          {/* Lead paragraph */}
          <Reveal delayMs={210}>
            <p className="max-w-[52ch] text-[var(--mustard-fg)]/90 text-[18px] leading-[1.65] my-8 font-medium">
              I’m <b className="font-bold">{PROFILE_DATA.shortName}</b>, a developer passionate about building modern web applications, backend systems, and practical digital solutions.
            </p>
          </Reveal>

          {/* CTA Buttons & Contact Link */}
          <Reveal delayMs={280}>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-[15px] bg-[var(--bg2)] text-[var(--fg)] border-2 border-[var(--ink)] transition-colors duration-200 hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
              >
                View Projects <ArrowRight className="w-[18px] h-[18px]" />
              </a>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--mustard-fg)] hover:text-[var(--acc)] underline decoration-2 underline-offset-8 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-sm"
              >
                <Mail className="w-4 h-4" /> Contact ({PROFILE_DATA.email})
              </a>
            </div>
          </Reveal>
        </div>

        {/* Interactive Terminal code card */}
        <Reveal delayMs={280} variant="zoom">
          <CodePlayground />
        </Reveal>
      </div>
    </section>
  );
}
