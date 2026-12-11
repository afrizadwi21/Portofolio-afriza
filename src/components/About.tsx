"use client";

import React from "react";
import Image from "next/image";
import { Reveal, TitleReveal } from "./Reveal";
import { PROFILE_DATA } from "../lib/data";

export function About() {
  return (
    <section id="about" className="py-24 bg-[var(--bg)] border-b-2 border-[var(--ink)] relative overflow-hidden">
      <div className="max-w-[1180px] w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-[70px] items-start">
        {/* Left column: Heading, Quote, and Framed Vintage Portrait Plate */}
        <div>
          <TitleReveal text="Curious by default. Builder by habit." className="mb-6 max-w-[15ch]" />

          <Reveal delayMs={100} variant="left">
            <blockquote className="text-[clamp(21px,2.5vw,28px)] leading-[1.35] pl-[22px] border-l border-[var(--ink)] text-[var(--fg)] mt-8 font-medium">
              {PROFILE_DATA.quote}
            </blockquote>
          </Reveal>

          {/* Framed 70s Portrait Specimen Plate */}
          <Reveal delayMs={200} variant="zoom">
            <figure className="poster-card rounded-2xl overflow-hidden bg-[var(--mustard)] max-w-[340px] mx-auto lg:mx-0 mt-12">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden">
                <Image
                  src="/Foto.png"
                  alt={`Foto ${PROFILE_DATA.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <figcaption className="px-4 py-3 bg-[var(--bg2)] border-t-2 border-[var(--ink)] flex items-center justify-between font-mono text-xs text-[var(--fg)]">
                <span className="font-bold">{PROFILE_DATA.name}</span>
                <span className="text-[var(--mut)]">SMKN 4 Padalarang</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right column: Editorial Narrative, Facts Ledger, and Interest Chips */}
        <div className="space-y-5 pt-1">
          <Reveal delayMs={150} variant="right">
            <p className="text-[var(--mut)] text-[18px] leading-[1.7]">
              I’m a <b className="text-[var(--fg)] font-bold">Software & Game Development</b> student at SMK Negeri 4 Padalarang, growing from front-end foundations toward <b className="text-[var(--fg)] font-bold">full-stack engineering</b>.
            </p>
          </Reveal>

          <Reveal delayMs={220} variant="right">
            <p className="text-[var(--mut)] text-[18px] leading-[1.7]">
              Along the way I’ve worked on <b className="text-[var(--fg)] font-bold">backend APIs</b> and <b className="text-[var(--fg)] font-bold">business-oriented applications</b>, the kind of software that supports real workflows, from managing orders to organising distribution.
            </p>
          </Reveal>

          <Reveal delayMs={280} variant="right">
            <p className="text-[var(--mut)] text-[18px] leading-[1.7]">
              What keeps me going is solving technical problems and learning the next tool a little better than the last.
            </p>
          </Reveal>

          {/* Quick Facts Ledger */}
          <Reveal delayMs={350} variant="zoom">
            <div className="poster-card grid grid-cols-1 sm:grid-cols-2 gap-[2px] bg-[var(--ink)] rounded-2xl overflow-hidden mt-9">
              <div className="bg-[var(--bg2)] p-[22px]">
                <small className="block text-[var(--acc)] font-mono text-[11px] tracking-[0.1em] uppercase mb-1.5 font-bold">
                  Education
                </small>
                <span className="text-[var(--fg)] text-base font-medium">
                  {PROFILE_DATA.school}
                </span>
              </div>
              <div className="bg-[var(--bg2)] p-[22px]">
                <small className="block text-[var(--acc)] font-mono text-[11px] tracking-[0.1em] uppercase mb-1.5 font-bold">
                  Major
                </small>
                <span className="text-[var(--fg)] text-base font-medium">
                  {PROFILE_DATA.major}
                </span>
              </div>
              <div className="bg-[var(--bg2)] p-[22px]">
                <small className="block text-[var(--acc)] font-mono text-[11px] tracking-[0.1em] uppercase mb-1.5 font-bold">
                  Currently learning
                </small>
                <span className="text-[var(--fg)] text-base font-medium">
                  {PROFILE_DATA.learning}
                </span>
              </div>
              <div className="bg-[var(--bg2)] p-[22px]">
                <small className="block text-[var(--acc)] font-mono text-[11px] tracking-[0.1em] uppercase mb-1.5 font-bold">
                  Direction
                </small>
                <span className="text-[var(--fg)] text-base font-medium">
                  {PROFILE_DATA.direction}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Interest Chips */}
          <Reveal delayMs={400}>
            <div className="flex flex-wrap gap-2 mt-6">
              {PROFILE_DATA.chips.map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-[7px] rounded-full border-2 border-[var(--ink)] bg-[var(--bg2)] text-[var(--fg)] text-[13px] font-semibold"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
