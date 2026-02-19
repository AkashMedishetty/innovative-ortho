"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Innovation } from "@/types";
import { ImageCarousel } from "@/components/ImageCarousel";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const MAX_HOME_CARDS = 8;

export interface StickyScrollSectionProps {
  innovations: Innovation[];
  onCardClick: (innovation: Innovation) => void;
}

export function StickyScrollSection({
  innovations,
  onCardClick,
}: StickyScrollSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const prefersReducedMotion = useReducedMotion();

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(innovations.map((i) => i.category)));
    return ["All", ...cats];
  }, [innovations]);

  // Filter + cap
  const visibleInnovations = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? innovations
        : innovations.filter((i) => i.category === activeCategory);
    return filtered.slice(0, MAX_HOME_CARDS);
  }, [innovations, activeCategory]);

  const cardCount = visibleInnovations.length;

  // Reset index when category changes
  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  // GSAP scroll-driven card stack
  useEffect(() => {
    if (!sectionRef.current || !pinRef.current || cardCount === 0) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: pinRef.current,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const index = Math.min(
            Math.floor(progress * cardCount),
            cardCount - 1
          );
          setActiveIndex(index);
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [cardCount, activeCategory]);

  function getCardStyle(index: number): React.CSSProperties {
    const distance = index - activeIndex;

    let opacity = 0;
    let scale = 0.92;
    let translateY = 100;

    if (distance === 0) {
      opacity = 1;
      scale = 1;
      translateY = 0;
    } else if (distance === 1) {
      opacity = 0.15;
      scale = 0.95;
      translateY = 55;
    } else if (distance === 2) {
      opacity = 0.05;
      scale = 0.9;
      translateY = 80;
    } else if (distance === -1) {
      opacity = 0;
      scale = 1.02;
      translateY = -100;
    }

    return {
      opacity,
      transform: prefersReducedMotion
        ? `scale(${scale})`
        : `scale(${scale}) translateY(${translateY}%)`,
      transition: prefersReducedMotion
        ? "none"
        : "opacity 0.3s cubic-bezier(0.22,1,0.36,1), transform 0.3s cubic-bezier(0.22,1,0.36,1)",
      position: "absolute" as const,
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: distance === 0 ? "auto" : "none",
      zIndex: cardCount - Math.abs(distance),
    };
  }

  return (
    <section
      ref={sectionRef}
      style={{ height: `${cardCount * 100}vh` }}
      className="relative"
      aria-label="Innovation sticky scroll showcase"
    >
      <div
        ref={pinRef}
        className="relative flex h-screen w-full items-center justify-center overflow-hidden"
      >
        {/* Category tabs — fixed horizontal scroll row */}
        <div className="absolute top-20 inset-x-0 z-30 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 px-4 py-2 w-max mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 shrink-0
                  ${cat === activeCategory
                    ? "bg-[var(--color-accent)] text-[var(--color-bg-primary)] shadow-md"
                    : "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  }`}
                aria-pressed={cat === activeCategory}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Progress dots — right side */}
        <div className="absolute right-3 sm:right-6 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2">
          {visibleInnovations.map((_, i) => (
            <button
              key={i}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "scale-150 bg-[var(--color-accent)]"
                  : "bg-[var(--color-border)] hover:bg-[var(--color-text-secondary)]"
              }`}
              aria-label={`Go to card ${i + 1}`}
            />
          ))}
        </div>

        {/* Card counter + "View all" link */}
        <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 flex items-center gap-3">
          <span className="rounded-full bg-[var(--color-bg-secondary)]/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
            {activeIndex + 1} / {cardCount}
          </span>
          {innovations.length > MAX_HOME_CARDS && (
            <Link
              href="/innovations"
              className="rounded-full bg-[var(--color-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--color-bg-primary)] transition-transform duration-200 hover:scale-105"
            >
              View all {innovations.length} →
            </Link>
          )}
        </div>

        {/* Cards — dating app style, shifted down for tab clearance */}
        <div className="relative w-[90vw] max-w-[480px] h-[72vh] mt-12">
          <AnimatePresence mode="wait">
            {visibleInnovations.map((innovation, index) => (
              <div key={innovation.id} style={getCardStyle(index)}>
                <DatingCard
                  innovation={innovation}
                  onClick={() => onCardClick(innovation)}
                  isActive={index === activeIndex}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}


/* ── Dating-app style card with float + glow ── */

interface DatingCardProps {
  innovation: Innovation;
  onClick: () => void;
  isActive: boolean;
  prefersReducedMotion: boolean;
}

const floatAnimation = {
  y: [0, -8, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

function DatingCard({ innovation, onClick, isActive, prefersReducedMotion }: DatingCardProps) {
  return (
    <motion.div
      animate={isActive && !prefersReducedMotion ? floatAnimation : { y: 0 }}
      onClick={onClick}
      role="button"
      tabIndex={isActive ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${innovation.name}`}
      className="w-full h-full rounded-3xl overflow-hidden cursor-pointer
        bg-[var(--color-card-bg)] border border-[var(--color-border)]
        shadow-[0_8px_60px_var(--color-card-shadow)]
        transition-shadow duration-300
        hover:shadow-[0_16px_80px_var(--color-card-shadow)]
        focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none
        flex flex-col relative"
    >
      {/* Image carousel — top ~60% */}
      <div className="relative flex-1 min-h-0">
        <ImageCarousel
          images={innovation.images}
          alt={innovation.name}
          className="h-full w-full"
          showDots={true}
          showArrows={true}
        />

        {/* Gradient overlay at bottom of image for text readability */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-card-bg)] to-transparent pointer-events-none" />
      </div>

      {/* Content area — bottom portion */}
      <div className="px-6 pb-6 pt-2 flex flex-col gap-3 relative z-10">
        {/* Department + Category inline tags */}
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[var(--color-accent)]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--color-accent)] uppercase tracking-wider">
            {innovation.category}
          </span>
          <span className="text-[10px] text-[var(--color-text-secondary)]">
            {innovation.department}
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] leading-tight">
          {innovation.name}
        </h3>

        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] line-clamp-3">
          {innovation.description}
        </p>

        <div className="flex items-center gap-2 mt-1">
          {/* Innovator avatar placeholder */}
          <div className="h-8 w-8 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-xs font-bold text-[var(--color-accent)]">
            {innovation.innovator.split(" ").map(w => w[0]).join("")}
          </div>
          <span className="text-sm font-medium text-[var(--color-text-primary)]">
            {innovation.innovator}
          </span>
        </div>

        {/* Tap hint */}
        <div className="mt-auto pt-2 text-center">
          <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]/50">
            Tap for details
          </span>
        </div>
      </div>

      {/* Bottom lighting / glow effect */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none rounded-b-3xl"
        style={{
          background: "radial-gradient(ellipse 80% 100% at 50% 100%, var(--color-accent), transparent)",
          opacity: 0.12,
        }}
      />
      {/* Subtle edge light line */}
      <div
        className="absolute bottom-0 left-[10%] right-[10%] h-[1px] pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
          opacity: 0.3,
        }}
      />
    </motion.div>
  );
}
