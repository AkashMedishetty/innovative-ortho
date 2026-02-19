import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  StickyScrollSection,
  StickyScrollSectionProps,
} from "./StickyScrollSection";
import { Innovation } from "@/types";

// Store mock references on globalThis to avoid jest.mock hoisting issues
const _mockScrollTriggerCreate = jest.fn();
const _mockContextRevert = jest.fn();
(globalThis as Record<string, unknown>).__mockSTCreate = _mockScrollTriggerCreate;
(globalThis as Record<string, unknown>).__mockCtxRevert = _mockContextRevert;

jest.mock("gsap", () => ({
  __esModule: true,
  default: {
    registerPlugin: jest.fn(),
    context: jest.fn((fn: () => void) => {
      fn();
      return {
        revert: (globalThis as Record<string, unknown>).__mockCtxRevert as jest.Mock,
      };
    }),
  },
}));

jest.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    create: (...args: unknown[]) =>
      ((globalThis as Record<string, unknown>).__mockSTCreate as jest.Mock)(...args),
  },
}));

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: React.forwardRef(function MotionDiv(
      props: React.HTMLAttributes<HTMLDivElement> & {
        layoutId?: string;
        whileHover?: unknown;
        whileTap?: unknown;
      },
      ref: React.Ref<HTMLDivElement>
    ) {
      const { layoutId, whileHover, whileTap, ...rest } = props;
      return <div ref={ref} data-layoutid={layoutId} {...rest} />;
    }),
  },
}));

const sampleInnovations: Innovation[] = [
  {
    id: "inno-001",
    name: "Adaptive Bone Fixation Plate",
    description: "A next-generation fixation plate.",
    innovator: "Dr. Elena Vasquez",
    department: "Trauma & Reconstruction",
    category: "Instruments",
    specifications: { Material: "Titanium Alloy" },
    images: ["/placeholder-1.jpg"],
  },
  {
    id: "inno-002",
    name: "Minimally Invasive ACL Repair",
    description: "A novel arthroscopic approach.",
    innovator: "Dr. Marcus Chen",
    department: "Sports Medicine",
    category: "Techniques",
    specifications: { "Incision Size": "< 2cm" },
    images: ["/placeholder-2.jpg"],
  },
  {
    id: "inno-003",
    name: "Bioactive Ceramic Spinal Cage",
    description: "An interbody fusion cage.",
    innovator: "Dr. Aisha Patel",
    department: "Spine Surgery",
    category: "Implants",
    specifications: { Material: "PEEK" },
    images: ["/placeholder-3.jpg"],
  },
];

function renderSection(overrides: Partial<StickyScrollSectionProps> = {}) {
  const props: StickyScrollSectionProps = {
    innovations: sampleInnovations,
    onCardClick: jest.fn(),
    ...overrides,
  };
  return { ...render(<StickyScrollSection {...props} />), props };
}

describe("StickyScrollSection", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders a section with aria-label", () => {
    renderSection();
    expect(
      screen.getByLabelText("Innovation sticky scroll showcase")
    ).toBeInTheDocument();
  });

  it("sets section height based on number of innovations", () => {
    const { container } = renderSection();
    const section = container.querySelector("section");
    expect(section?.style.height).toBe(`${sampleInnovations.length * 100}vh`);
  });

  it("renders all innovation cards", () => {
    renderSection();
    for (const innovation of sampleInnovations) {
      expect(screen.getByText(innovation.name)).toBeInTheDocument();
    }
  });

  it("renders progress indicator dots matching innovation count", () => {
    const { container } = renderSection();
    // Progress dots are h-2 w-2 rounded-full elements
    const dots = container.querySelectorAll(".h-2.w-2.rounded-full");
    expect(dots.length).toBe(sampleInnovations.length);
  });

  it("displays card counter showing 1 / N initially", () => {
    renderSection();
    expect(
      screen.getByText(`1 / ${sampleInnovations.length}`)
    ).toBeInTheDocument();
  });

  it("creates a GSAP ScrollTrigger on mount", () => {
    renderSection();
    expect(_mockScrollTriggerCreate).toHaveBeenCalledTimes(1);
    const config = _mockScrollTriggerCreate.mock.calls[0][0];
    expect(config.pin).toBeTruthy();
    expect(config.scrub).toBe(true);
    expect(config.start).toBe("top top");
    expect(config.end).toBe("bottom bottom");
  });

  it("cleans up GSAP context on unmount", () => {
    const { unmount } = renderSection();
    unmount();
    expect(_mockContextRevert).toHaveBeenCalledTimes(1);
  });

  it("calls onCardClick when a card is clicked", () => {
    const onCardClick = jest.fn();
    renderSection({ onCardClick });
    // The first card is active (index 0), so it's clickable
    fireEvent.click(
      screen.getByLabelText(`View details for ${sampleInnovations[0].name}`)
    );
    expect(onCardClick).toHaveBeenCalledWith(sampleInnovations[0]);
  });

  it("assigns unique layoutIds with sticky- prefix", () => {
    const { container } = renderSection();
    const layoutIds = Array.from(
      container.querySelectorAll("[data-layoutid]")
    ).map((el) => el.getAttribute("data-layoutid"));
    for (const innovation of sampleInnovations) {
      expect(layoutIds).toContain(`sticky-${innovation.id}`);
    }
  });

  it("does not create ScrollTrigger when innovations array is empty", () => {
    renderSection({ innovations: [] });
    expect(_mockScrollTriggerCreate).not.toHaveBeenCalled();
  });

  it("renders nothing visible in the card area when innovations is empty", () => {
    const { container } = renderSection({ innovations: [] });
    const section = container.querySelector("section");
    expect(section?.style.height).toBe("0vh");
  });

  it("uses InnovationCard with variant sticky", () => {
    const { container } = renderSection();
    // sticky variant cards have w-64 class
    const stickyCards = container.querySelectorAll(".w-64");
    expect(stickyCards.length).toBe(sampleInnovations.length);
  });
});
