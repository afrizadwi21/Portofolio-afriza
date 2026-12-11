"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  variant?: "up" | "left" | "right" | "zoom";
  delayMs?: number;
  className?: string;
  eager?: boolean;
}

export function Reveal({
  children,
  variant = "up",
  delayMs = 0,
  className = "",
  eager = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  if (eager) {
    return <div className={className}>{children}</div>;
  }

  const getTransform = () => {
    if (isVisible) return "none";
    switch (variant) {
      case "left":
        return "translateX(-40px)";
      case "right":
        return "translateX(40px)";
      case "zoom":
        return "scale(0.96) translateY(20px)";
      default:
        return "translateY(22px)";
    }
  };

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition:
          "opacity 0.7s cubic-bezier(.2,.8,.2,1), transform 0.7s cubic-bezier(.2,.8,.2,1)",
        transitionDelay: `${delayMs}ms`,
      }}
      className={`motion-reduce:!opacity-100 motion-reduce:!transform-none ${className}`}
    >
      {children}
    </div>
  );
}

export function TitleReveal({
  text,
  className = "",
  highlightWord,
  accentColor = "var(--acc)",
}: {
  text: string;
  className?: string;
  highlightWord?: string;
  accentColor?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <h2
      ref={ref}
      className={`text-balance font-display text-[clamp(34px,5.2vw,62px)] leading-[1.06] ${className}`}
    >
      {words.map((word, i) => {
        const isHighlight =
          highlightWord &&
          word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <React.Fragment key={i}>
            <span className="inline-block overflow-hidden align-top py-0.5">
              <span
                style={{
                  transform: isVisible
                    ? "none"
                    : "translateY(112%) rotate(5deg)",
                  transformOrigin: "left bottom",
                  transition: `transform 0.9s cubic-bezier(.2,.8,.2,1) ${i * 70}ms`,
                  color: isHighlight ? accentColor : undefined,
                }}
                className="inline-block motion-reduce:!transform-none"
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </h2>
  );
}
