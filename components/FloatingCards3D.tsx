"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import gsap from "gsap";
import { Innovation } from "@/types";
import { InnovationCard } from "./InnovationCard";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface FloatingCardPosition {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
}

interface FloatingCards3DProps {
  innovations: Innovation[];
  onCardClick: (innovation: Innovation) => void;
}

const DESKTOP_CARD_COUNT = 8;
const MOBILE_CARD_COUNT = 4;
const MOBILE_BREAKPOINT = 768;

/** Generate a random position within bounds */
function generatePosition(isMobile: boolean): FloatingCardPosition {
  const spreadX = isMobile ? 120 : 300;
  const spreadY = isMobile ? 80 : 200;
  const spreadZ = isMobile ? 30 : 80;

  return {
    x: (Math.random() - 0.5) * spreadX,
    y: (Math.random() - 0.5) * spreadY,
    z: (Math.random() - 0.5) * spreadZ,
    rotateX: (Math.random() - 0.5) * 10,
    rotateY: (Math.random() - 0.5) * 10,
  };
}

export function FloatingCards3D({ innovations, onCardClick }: FloatingCards3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const checkMobile = useCallback(() => {
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
  }, []);

  useEffect(() => {
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [checkMobile]);

  const cardCount = isMobile ? MOBILE_CARD_COUNT : DESKTOP_CARD_COUNT;
  const visibleInnovations = useMemo(
    () => innovations.slice(0, cardCount),
    [innovations, cardCount]
  );

  // Generate stable initial positions
  const positions = useMemo<FloatingCardPosition[]>(
    () => visibleInnovations.map(() => generatePosition(isMobile)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [visibleInnovations.length, isMobile]
  );

  // GSAP drift animations — skip when user prefers reduced motion
  useEffect(() => {
    // Kill previous tweens
    tweensRef.current.forEach((t) => t.kill());
    tweensRef.current = [];

    cardRefs.current.forEach((el, i) => {
      if (!el) return;

      const pos = positions[i];
      if (!pos) return;

      // Set initial static position regardless of motion preference
      gsap.set(el, {
        x: pos.x,
        y: pos.y,
        z: pos.z,
        rotateX: pos.rotateX,
        rotateY: pos.rotateY,
      });
    });

    // Skip continuous drift when reduced motion is preferred
    if (prefersReducedMotion) return;

    const driftAmp = isMobile ? 10 : 25;
    const rotAmp = isMobile ? 2 : 5;

    cardRefs.current.forEach((el, i) => {
      if (!el) return;

      const pos = positions[i];
      if (!pos) return;

      // Continuous sinusoidal drift
      const tween = gsap.to(el, {
        x: pos.x + (Math.random() - 0.5) * driftAmp * 2,
        y: pos.y + (Math.random() - 0.5) * driftAmp * 2,
        z: pos.z + (Math.random() - 0.5) * (driftAmp * 0.5),
        rotateX: pos.rotateX + (Math.random() - 0.5) * rotAmp * 2,
        rotateY: pos.rotateY + (Math.random() - 0.5) * rotAmp * 2,
        duration: 3 + Math.random() * 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      tweensRef.current.push(tween);
    });

    return () => {
      tweensRef.current.forEach((t) => t.kill());
      tweensRef.current = [];
    };
  }, [positions, isMobile, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] sm:h-[600px] md:h-[700px]"
      style={{ perspective: "1200px" }}
      data-testid="floating-cards-container"
    >
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {visibleInnovations.map((innovation, index) => (
          <div
            key={innovation.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="absolute will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
            data-testid={`floating-card-wrapper-${index}`}
          >
            <InnovationCard
              innovation={innovation}
              layoutId={`floating-${innovation.id}`}
              variant="floating"
              onClick={() => onCardClick(innovation)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
