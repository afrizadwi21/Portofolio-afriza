"use client";

import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Reveal, TitleReveal } from "./Reveal";
import { PROFILE_DATA } from "../lib/data";
import { TechIcon, LinkedInIcon } from "../lib/icons";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[var(--mustard)] text-[var(--mustard-fg)] text-center relative overflow-hidden">
      <div className="max-w-[1180px] w-full mx-auto px-4 sm:px-6 relative z-10">
        <TitleReveal
          text="Have an idea? Let’s build something meaningful."
          highlightWord="meaningful."
          accentColor="var(--hl)"
          className="max-w-[14ch] mx-auto mb-6 !text-[clamp(40px,6.8vw,86px)] !leading-[1.04]"
        />

        <Reveal delayMs={200}>
          <p className="max-w-[48ch] mx-auto mb-9 text-[var(--mustard-fg)]/90 text-lg leading-relaxed font-medium">
            Open to internships, collaborations and conversations about code.
          </p>
        </Reveal>

        <Reveal delayMs={300}>
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-bold text-base bg-[var(--bg2)] text-[var(--fg)] border-2 border-[var(--ink)] transition-colors duration-200 hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            Contact Me <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Contact links row */}
        <Reveal delayMs={400} variant="zoom">
          <div className="flex flex-wrap gap-3 justify-center items-center mt-12">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg2)] text-sm font-semibold text-[var(--fg)] transition-all duration-200 hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
            >
              <Mail className="w-4 h-4" />
              <span>{PROFILE_DATA.email}</span>
            </a>

            <a
              href={PROFILE_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg2)] text-sm font-semibold text-[var(--fg)] transition-all duration-200 hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <TechIcon name="GitHub" />
              </span>
              <span>github.com/afrizadwi21</span>
            </a>

            <a
              href={PROFILE_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg2)] text-sm font-semibold text-[var(--fg)] transition-all duration-200 hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>linkedin.com/in/afrizadwi</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
