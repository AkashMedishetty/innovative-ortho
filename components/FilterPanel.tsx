"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import type { FilterOptions, ActiveFilters } from "@/types";

const themeColors = {
  light: { bg: "#FAFAF9", overlay: "rgba(28,25,23,0.6)", border: "#E7E5E4" },
  dark: { bg: "#0C0A09", overlay: "rgba(0,0,0,0.7)", border: "#292524" },
};

export interface FilterPanelProps {
  filterOptions: FilterOptions;
  activeFilters: ActiveFilters;
  onFilterChange: (filters: ActiveFilters) => void;
}

export function FilterPanel({
  filterOptions,
  activeFilters,
  onFilterChange,
}: FilterPanelProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const colors = themeColors[mounted && resolvedTheme === "dark" ? "dark" : "light"];

  function toggleFilter(
    group: keyof ActiveFilters,
    value: string
  ) {
    const current = activeFilters[group];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFilterChange({ ...activeFilters, [group]: next });
  }

  const filterContent = (
    <div className="flex flex-col gap-6">
      <FilterGroup
        label="Categories"
        options={filterOptions.categories}
        selected={activeFilters.categories}
        onToggle={(v) => toggleFilter("categories", v)}
      />
      <FilterGroup
        label="Departments"
        options={filterOptions.departments}
        selected={activeFilters.departments}
        onToggle={(v) => toggleFilter("departments", v)}
      />
      <FilterGroup
        label="Innovators"
        options={filterOptions.innovators}
        selected={activeFilters.innovators}
        onToggle={(v) => toggleFilter("innovators", v)}
      />
    </div>
  );

  return (
    <>
      {/* Desktop sidebar panel */}
      <aside className="hidden md:block w-60 shrink-0" aria-label="Filters">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-4">
          Filters
        </h2>
        {filterContent}
      </aside>

      {/* Mobile: trigger button + slide-out drawer */}
      <div className="md:hidden">
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Open filters"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)]
            bg-[var(--color-card-bg)] px-4 py-2.5 text-sm font-medium min-h-[44px]
            text-[var(--color-text-primary)] transition-colors duration-200
            hover:bg-[var(--color-bg-secondary)] focus:outline-none focus-visible:ring-2
            focus-visible:ring-[var(--color-accent)]"
        >
          <FilterIcon />
          Filters
        </button>

        <AnimatePresence>
          {drawerOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setDrawerOpen(false)}
                aria-hidden="true"
                style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 40,
                  backgroundColor: colors.overlay,
                }}
              />

              {/* Drawer panel */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                role="dialog"
                aria-label="Filter panel"
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  zIndex: 50,
                  height: "100%",
                  width: "18rem",
                  backgroundColor: colors.bg,
                  borderRight: `1px solid ${colors.border}`,
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                  display: "flex",
                  flexDirection: "column" as const,
                  overflowY: "auto" as const,
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                    Filters
                  </h2>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close filters"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full
                      text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]
                      transition-colors duration-200 focus:outline-none focus-visible:ring-2
                      focus-visible:ring-[var(--color-accent)]"
                  >
                    <CloseIcon />
                  </button>
                </div>

                <div className="p-4">
                  {filterContent}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/* ── Sub-components ── */

interface FilterGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

function FilterGroup({ label, options, selected, onToggle }: FilterGroupProps) {
  if (options.length === 0) return null;

  return (
    <fieldset>
      <legend className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = selected.includes(option);
          return (
            <button
              key={option}
              onClick={() => onToggle(option)}
              aria-pressed={isActive}
              className={`rounded-full px-3 py-2 text-xs font-medium transition-colors duration-200
                min-h-[44px] min-w-[44px]
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]
                ${
                  isActive
                    ? "bg-[var(--color-accent)] text-[var(--color-bg-primary)]"
                    : "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function FilterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
