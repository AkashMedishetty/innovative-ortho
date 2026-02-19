"use client";

import { motion } from "framer-motion";
import { Innovation } from "@/types";
import { InnovationCard } from "@/components/InnovationCard";

export interface CatalogCardProps {
  innovation: Innovation;
  layoutId: string;
  onClick: () => void;
}

export function CatalogCard({ innovation, layoutId, onClick }: CatalogCardProps) {
  return (
    <motion.div
      layout
      className="group relative cursor-pointer rounded-2xl bg-[var(--color-card-bg)] border border-[var(--color-border)] p-3 transition-shadow duration-300 hover:shadow-[0_12px_40px_var(--color-card-shadow)] hover:-translate-y-1"
      onClick={onClick}
      role="article"
      aria-label={`${innovation.name} by ${innovation.innovator}`}
    >
      <InnovationCard
        innovation={innovation}
        layoutId={layoutId}
        variant="catalog"
        onClick={onClick}
      />

      {/* Additional catalog info */}
      <div className="mt-3 space-y-1 px-1">
        <p className="text-xs text-[var(--color-text-secondary)]">
          by {innovation.innovator}
        </p>
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] line-clamp-2">
          {innovation.description}
        </p>
      </div>
    </motion.div>
  );
}
