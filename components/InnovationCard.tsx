"use client";

import { motion } from "framer-motion";
import { Innovation } from "@/types";
import { ImageCarousel } from "@/components/ImageCarousel";

export interface InnovationCardProps {
  innovation: Innovation;
  layoutId: string;
  variant: "floating" | "catalog" | "sticky";
  onClick?: () => void;
}

const variantStyles: Record<InnovationCardProps["variant"], string> = {
  floating:
    "w-40 sm:w-48 cursor-pointer",
  catalog:
    "w-full cursor-pointer",
  sticky:
    "w-64 sm:w-72 cursor-pointer",
};

export function InnovationCard({
  innovation,
  layoutId,
  variant,
  onClick,
}: InnovationCardProps) {
  return (
    <motion.div
      layoutId={layoutId}
      onClick={onClick}
      className={`
        relative aspect-[1/2] overflow-hidden rounded-2xl
        bg-[var(--color-card-bg)] border border-[var(--color-border)]
        shadow-[0_4px_24px_var(--color-card-shadow)]
        transition-shadow duration-300
        focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none
        ${variantStyles[variant]}
      `}
      whileHover={{ scale: 1.03, boxShadow: "0 8px 40px var(--color-card-shadow)" }}
      whileTap={{ scale: 0.98 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={`View details for ${innovation.name}`}
    >
      {/* Image carousel area */}
      <div className="absolute inset-0 bottom-1/3">
        <ImageCarousel
          images={innovation.images}
          alt={innovation.name}
          className="h-full w-full"
          showDots={true}
          showArrows={false}
        />
      </div>

      {/* Content area */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-2 p-4">
        {/* Category badge */}
        <span className="inline-block self-start rounded-full bg-[var(--color-accent)]/15 px-3 py-0.5 text-xs font-medium text-[var(--color-accent)]">
          {innovation.category}
        </span>

        {/* Title */}
        <h3 className="text-sm font-semibold leading-tight text-[var(--color-text-primary)] line-clamp-2">
          {innovation.name}
        </h3>
      </div>
    </motion.div>
  );
}
