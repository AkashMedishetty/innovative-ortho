import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { InnovationGrid, InnovationGridProps } from "./InnovationGrid";
import { Innovation } from "@/types";

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: React.forwardRef(function MotionDiv(
      props: React.HTMLAttributes<HTMLDivElement> & {
        layoutId?: string;
        whileHover?: unknown;
        whileTap?: unknown;
        layout?: boolean;
        variants?: unknown;
        initial?: string;
        animate?: string;
        exit?: string;
        transition?: unknown;
      },
      ref: React.Ref<HTMLDivElement>
    ) {
      const {
        layoutId, whileHover, whileTap, layout,
        variants, initial, animate, exit, transition,
        ...rest
      } = props;
      return <div ref={ref} data-layoutid={layoutId} {...rest} />;
    }),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const sampleInnovations: Innovation[] = [
  {
    id: "inno-001",
    name: "Adaptive Bone Fixation Plate",
    description: "A next-generation fixation plate.",
    innovator: "Dr. Elena Vasquez",
    department: "Trauma & Reconstruction",
    category: "Instruments",
    specifications: { Material: "Titanium" },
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

function renderGrid(overrides: Partial<InnovationGridProps> = {}) {
  const defaultProps: InnovationGridProps = {
    innovations: sampleInnovations,
    viewMode: "grid",
    onCardClick: jest.fn(),
    ...overrides,
  };
  return render(<InnovationGrid {...defaultProps} />);
}

describe("InnovationGrid", () => {
  describe("empty state", () => {
    it("shows empty-state message when no innovations", () => {
      renderGrid({ innovations: [] });
      expect(screen.getByText("No innovations found")).toBeInTheDocument();
    });

    it("shows a helpful suggestion in empty state", () => {
      renderGrid({ innovations: [] });
      expect(
        screen.getByText("Try adjusting your filters or search query.")
      ).toBeInTheDocument();
    });

    it("has role=status on empty state container", () => {
      renderGrid({ innovations: [] });
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  describe("grid mode", () => {
    it("renders all innovation cards", () => {
      renderGrid();
      expect(screen.getByText("Adaptive Bone Fixation Plate")).toBeInTheDocument();
      expect(screen.getByText("Minimally Invasive ACL Repair")).toBeInTheDocument();
      expect(screen.getByText("Bioactive Ceramic Spinal Cage")).toBeInTheDocument();
    });

    it("applies grid layout classes", () => {
      const { container } = renderGrid({ viewMode: "grid" });
      const gridContainer = container.firstElementChild;
      expect(gridContainer?.className).toContain("grid");
      expect(gridContainer?.className).toContain("grid-cols-1");
      expect(gridContainer?.className).toContain("sm:grid-cols-2");
      expect(gridContainer?.className).toContain("lg:grid-cols-3");
    });
  });

  describe("list mode", () => {
    it("applies list layout classes", () => {
      const { container } = renderGrid({ viewMode: "list" });
      const listContainer = container.firstElementChild;
      expect(listContainer?.className).toContain("flex");
      expect(listContainer?.className).toContain("flex-col");
    });
  });

  describe("interactions", () => {
    it("calls onCardClick with the correct innovation when a card is clicked", () => {
      const handleClick = jest.fn();
      renderGrid({ onCardClick: handleClick });
      const articles = screen.getAllByRole("article");
      fireEvent.click(articles[1]);
      expect(handleClick).toHaveBeenCalledWith(sampleInnovations[1]);
    });
  });
});
