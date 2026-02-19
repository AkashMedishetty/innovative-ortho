"use client";

import { useState, useCallback } from "react";

export interface ImageCarouselProps {
  images: string[];
  alt: string;
  /** Aspect ratio class, e.g. "aspect-[4/3]" or "h-full" */
  className?: string;
  /** Show dot indicators */
  showDots?: boolean;
  /** Show arrow buttons */
  showArrows?: boolean;
}

export function ImageCarousel({
  images,
  alt,
  className = "",
  showDots = true,
  showArrows = true,
}: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);
  const count = images.length;

  const prev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrent((c) => (c - 1 + count) % count);
    },
    [count]
  );

  const next = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrent((c) => (c + 1) % count);
    },
    [count]
  );

  const goTo = useCallback((e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setCurrent(index);
  }, []);

  if (count === 0) {
    return (
      <div
        className={`bg-gradient-to-br from-[var(--color-accent)]/25 via-[var(--color-accent)]/10 to-[var(--color-bg-secondary)] ${className}`}
        aria-label={`Placeholder for ${alt}`}
      />
    );
  }

  if (count === 1) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <div
          className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/25 via-[var(--color-accent)]/10 to-[var(--color-bg-secondary)]"
          role="img"
          aria-label={`${alt} - image 1`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden group ${className}`}>
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative h-full w-full flex-shrink-0 bg-gradient-to-br from-[var(--color-accent)]/25 via-[var(--color-accent)]/10 to-[var(--color-bg-secondary)]"
            role="img"
            aria-label={`${alt} - image ${i + 1} of ${count}`}
            aria-hidden={i !== current}
          />
        ))}
      </div>

      {/* Arrow buttons */}
      {showArrows && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10
              h-8 w-8 rounded-full flex items-center justify-center
              bg-[var(--color-bg-primary)]/70 backdrop-blur-sm
              text-[var(--color-text-primary)]
              opacity-0 group-hover:opacity-100 transition-opacity duration-200
              hover:bg-[var(--color-bg-primary)] focus-visible:opacity-100
              focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10
              h-8 w-8 rounded-full flex items-center justify-center
              bg-[var(--color-bg-primary)]/70 backdrop-blur-sm
              text-[var(--color-text-primary)]
              opacity-0 group-hover:opacity-100 transition-opacity duration-200
              hover:bg-[var(--color-bg-primary)] focus-visible:opacity-100
              focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none"
          >
            <ChevronRight />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {showDots && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => goTo(e, i)}
              aria-label={`Go to image ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-200
                ${i === current
                  ? "w-4 bg-[var(--color-accent)]"
                  : "w-1.5 bg-[var(--color-text-secondary)]/40 hover:bg-[var(--color-text-secondary)]/70"
                }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}
