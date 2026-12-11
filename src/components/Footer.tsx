"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { PROFILE_DATA } from "../lib/data";
import { TechIcon, LinkedInIcon } from "../lib/icons";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t-2 border-[var(--ink)] bg-[var(--bg)] py-8">
      <div className="max-w-[1180px] w-full mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--mut)]">
        <Link
          href="#home"
          className="font-display tracking-[0.04em] text-lg flex items-center gap-2.5 text-[var(--fg)] hover:text-[var(--acc)] transition-colors"
        >
          <div className="relative w-7 h-7 rounded-lg overflow-hidden border-2 border-[var(--ink)] bg-[var(--bg2)] flex items-center justify-center shrink-0">
            <Image
              src="/logo-256.png"
              alt="Logo Afriza"
              fill
              sizes="28px"
              className="object-cover"
            />
          </div>
          <span>Afriza</span>
        </Link>

        <div className="font-medium text-[var(--fg)]">© 2026 {PROFILE_DATA.name}</div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full border-2 border-[var(--ink)] bg-[var(--bg2)] flex items-center justify-center text-[var(--fg)] hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--acc)]"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <TechIcon name="GitHub" />
            </span>
          </a>

          <a
            href={PROFILE_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full border-2 border-[var(--ink)] bg-[var(--bg2)] flex items-center justify-center text-[var(--fg)] hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--acc)]"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PROFILE_DATA.email}`}
            aria-label="Email"
            className="w-10 h-10 rounded-full border-2 border-[var(--ink)] bg-[var(--bg2)] flex items-center justify-center text-[var(--fg)] hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--acc)]"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="w-10 h-10 rounded-full border-2 border-[var(--ink)] bg-[var(--bg2)] flex items-center justify-center text-[var(--fg)] hover:bg-[var(--acc)] hover:text-[var(--acc-ink)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--acc)] cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
