"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const heading = "Innovative Ortho";

const letterVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.3 + i * 0.04,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + heading.length * 0.04 + 0.2,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const scrollHintVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay: 1.5, duration: 0.8 },
  },
};

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-[60vh] overflow-hidden bg-bg-primary px-4"
      data-testid="hero-section"
    >
      <div className="flex flex-col items-center text-center">
        <h1
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-text-primary tracking-tight"
          aria-label={heading}
        >
          {prefersReducedMotion
            ? heading.split("").map((letter, i) => (
                <span
                  key={`${letter}-${i}`}
                  className="inline-block"
                  style={{ display: letter === " " ? "inline" : "inline-block" }}
                  aria-hidden="true"
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))
            : heading.split("").map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                  style={{ display: letter === " " ? "inline" : "inline-block" }}
                  aria-hidden="true"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
        </h1>

        {prefersReducedMotion ? (
          <p className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl text-text-secondary font-sans max-w-2xl">
            Pioneering the Future of Orthopedic Excellence
          </p>
        ) : (
          <motion.p
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
            className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl text-text-secondary font-sans max-w-2xl"
          >
            Pioneering the Future of Orthopedic Excellence
          </motion.p>
        )}

        {/* Scroll hint */}
        {prefersReducedMotion ? (
          <div className="mt-12 flex flex-col items-center gap-2 text-text-secondary/50">
            <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-bounce">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        ) : (
          <motion.div
            variants={scrollHintVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 flex flex-col items-center gap-2 text-text-secondary/50"
          >
            <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-bounce">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        )}
      </div>
    </section>
  );
}
