"use client";

import { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { innovations } from "@/data/innovations";
import { filterInnovations } from "@/lib/filterInnovations";
import { extractFilterOptions } from "@/lib/extractFilterOptions";
import { SearchBar } from "@/components/SearchBar";
import { FilterPanel } from "@/components/FilterPanel";
import { ViewToggle } from "@/components/ViewToggle";
import { InnovationGrid } from "@/components/InnovationGrid";
import { ExpandedView } from "@/components/ExpandedView";
import type { ActiveFilters, Innovation } from "@/types";

export default function InnovationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
    categories: [],
    departments: [],
    innovators: [],
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedInnovation, setSelectedInnovation] = useState<Innovation | null>(null);

  const filterOptions = useMemo(() => extractFilterOptions(innovations), []);
  const filteredInnovations = useMemo(
    () => filterInnovations(innovations, searchQuery, activeFilters),
    [searchQuery, activeFilters]
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page heading */}
        <h1 className="mb-8 font-serif text-3xl font-bold text-[var(--color-text-primary)] sm:text-4xl">
          Innovation Catalog
        </h1>

        {/* Toolbar: search, mobile filter button, view toggle */}
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <div className="ml-auto flex items-center gap-3">
            {/* Mobile-only filter button (FilterPanel renders md:hidden button) */}
            <div className="md:hidden">
              <FilterPanel
                filterOptions={filterOptions}
                activeFilters={activeFilters}
                onFilterChange={setActiveFilters}
              />
            </div>
            <ViewToggle viewMode={viewMode} onToggle={setViewMode} />
          </div>
        </div>

        {/* Main content: desktop filter sidebar + grid */}
        <div className="flex gap-8">
          {/* Desktop sidebar (FilterPanel renders hidden md:block aside) */}
          <div className="hidden md:block">
            <FilterPanel
              filterOptions={filterOptions}
              activeFilters={activeFilters}
              onFilterChange={setActiveFilters}
            />
          </div>

          {/* Innovation grid */}
          <div className="flex-1 min-w-0">
            <InnovationGrid
              innovations={filteredInnovations}
              viewMode={viewMode}
              onCardClick={setSelectedInnovation}
            />
          </div>
        </div>
      </div>

      {/* Expanded view overlay */}
      <AnimatePresence>
        {selectedInnovation && (
          <ExpandedView
            innovation={selectedInnovation}
            layoutId={`catalog-${selectedInnovation.id}`}
            onClose={() => setSelectedInnovation(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
