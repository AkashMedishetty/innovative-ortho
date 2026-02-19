"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Innovation } from "@/types";
import { CatalogCard } from "@/components/CatalogCard";

export interface InnovationGridProps {
  innovations: Innovation[];
  viewMode: "grid" | "list";
  onCardClick: (innovation: Innovation) => void;
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export function InnovationGrid({ innovations, viewMode, onCardClick }: InnovationGridProps) {
  if (innovations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center" role="status">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mb-4 text-[var(--color-text-secondary)] opacity-40"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <p className="text-lg font-medium text-[var(--color-text-primary)]">
          No innovations found
        </p>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Try adjusting your filters or search query.
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        viewMode === "grid"
          ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          : "flex flex-col gap-4"
      }
    >
      <AnimatePresence mode="popLayout">
        {innovations.map((innovation) => (
          <motion.div
            key={innovation.id}
            layout
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={viewMode === "list" ? "max-w-3xl w-full" : ""}
          >
            <CatalogCard
              innovation={innovation}
              layoutId={`catalog-${innovation.id}`}
              onClick={() => onCardClick(innovation)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
