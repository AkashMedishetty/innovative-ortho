"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { HeroSection } from "@/components/HeroSection";
import { StickyScrollSection } from "@/components/StickyScrollSection";
import { ExpandedView } from "@/components/ExpandedView";
import { innovations } from "@/data/innovations";
import { Innovation } from "@/types";

export default function Home() {
  const [selected, setSelected] = useState<Innovation | null>(null);

  return (
    <div className="pt-16">
      <HeroSection />
      <StickyScrollSection
        innovations={innovations}
        onCardClick={setSelected}
      />

      <AnimatePresence>
        {selected && (
          <ExpandedView
            innovation={selected}
            layoutId={`card-${selected.id}`}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
