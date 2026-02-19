"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Innovation } from "@/types";
import { ImageCarousel } from "@/components/ImageCarousel";
import { useSmoothScroll } from "@/components/LenisSmoothScrollProvider";
import { useReducedMotion } from "@/lib/useReducedMotion";

export interface ExpandedViewProps {
  innovation: Innovation;
  layoutId: string;
  onClose: () => void;
}

export function ExpandedView({ innovation, layoutId, onClose }: ExpandedViewProps) {
  const { lenis } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const instantTransition = { duration: 0 };

  // Pause Lenis on mount, resume on unmount
  useEffect(() => {
    lenis?.stop();
    return () => {
      lenis?.start();
    };
  }, [lenis]);

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-40 bg-[var(--color-overlay)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={prefersReducedMotion ? instantTransition : { duration: 0.3 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Expanded content */}
      <motion.div
        layoutId={layoutId}
        className="fixed inset-4 z-50 overflow-y-auto rounded-2xl bg-[var(--color-card-bg)] shadow-2xl sm:inset-8 md:inset-16 lg:inset-24"
        transition={prefersReducedMotion ? instantTransition : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={`Details for ${innovation.name}`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-border)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none"
          aria-label="Close details"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="p-6 sm:p-8 md:p-12">
          {/* Image carousel */}
          <div className="mb-8 rounded-xl overflow-hidden">
            <ImageCarousel
              images={innovation.images}
              alt={innovation.name}
              className="aspect-[16/9] w-full"
              showDots={true}
              showArrows={true}
            />
          </div>

          {/* Name */}
          <h2 className="mb-2 font-serif text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl md:text-4xl">
            {innovation.name}
          </h2>

          {/* Department & Innovator */}
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)]/15 px-3 py-1 text-xs font-medium text-[var(--color-accent)]">
              {innovation.department}
            </span>
            <span>by {innovation.innovator}</span>
          </div>

          {/* Description */}
          <p className="mb-8 max-w-prose leading-relaxed text-[var(--color-text-secondary)]">
            {innovation.description}
          </p>

          {/* Specifications */}
          {Object.keys(innovation.specifications).length > 0 && (
            <div>
              <h3 className="mb-4 text-lg font-semibold text-[var(--color-text-primary)]">
                Specifications
              </h3>
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Object.entries(innovation.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="rounded-lg bg-[var(--color-bg-secondary)] p-4"
                  >
                    <dt className="mb-1 text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">
                      {key}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--color-text-primary)]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
