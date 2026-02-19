import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ExpandedView, ExpandedViewProps } from "./ExpandedView";
import { Innovation } from "@/types";

// Track lenis stop/start calls
const mockStop = jest.fn();
const mockStart = jest.fn();

jest.mock("@/components/LenisSmoothScrollProvider", () => ({
  useSmoothScroll: () => ({
    lenis: { stop: mockStop, start: mockStart },
  }),
}));

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: React.forwardRef(function MotionDiv(
      props: React.HTMLAttributes<HTMLDivElement> & {
        layoutId?: string;
        initial?: unknown;
        animate?: unknown;
        exit?: unknown;
        transition?: unknown;
      },
      ref: React.Ref<HTMLDivElement>
    ) {
      const { layoutId, initial, animate, exit, transition, ...rest } = props;
      return <div ref={ref} data-layoutid={layoutId} {...rest} />;
    }),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const sampleInnovation: Innovation = {
  id: "inno-test",
  name: "Adaptive Bone Fixation Plate",
  description: "A next-generation fixation plate that adapts to bone curvature.",
  innovator: "Dr. Test",
  department: "Trauma & Reconstruction",
  category: "Instruments",
  specifications: {
    Material: "Titanium Alloy Ti-6Al-4V",
    "Sizes Available": "Small, Medium, Large",
  },
  images: ["/placeholder-1.jpg", "/placeholder-2.jpg"],
};

function renderExpanded(overrides: Partial<ExpandedViewProps> = {}) {
  const props: ExpandedViewProps = {
    innovation: sampleInnovation,
    layoutId: "expanded-test",
    onClose: jest.fn(),
    ...overrides,
  };
  return { ...render(<ExpandedView {...props} />), onClose: props.onClose };
}

describe("ExpandedView", () => {
  beforeEach(() => {
    mockStop.mockClear();
    mockStart.mockClear();
  });

  it("renders the innovation name", () => {
    renderExpanded();
    expect(screen.getByText("Adaptive Bone Fixation Plate")).toBeInTheDocument();
  });

  it("renders the description", () => {
    renderExpanded();
    expect(
      screen.getByText("A next-generation fixation plate that adapts to bone curvature.")
    ).toBeInTheDocument();
  });

  it("renders the innovator", () => {
    renderExpanded();
    expect(screen.getByText("by Dr. Test")).toBeInTheDocument();
  });

  it("renders the department", () => {
    renderExpanded();
    expect(screen.getByText("Trauma & Reconstruction")).toBeInTheDocument();
  });

  it("renders specification keys and values", () => {
    renderExpanded();
    expect(screen.getByText("Material")).toBeInTheDocument();
    expect(screen.getByText("Titanium Alloy Ti-6Al-4V")).toBeInTheDocument();
    expect(screen.getByText("Sizes Available")).toBeInTheDocument();
    expect(screen.getByText("Small, Medium, Large")).toBeInTheDocument();
  });

  it("renders image placeholders for each image", () => {
    const { container } = renderExpanded();
    const placeholders = container.querySelectorAll('[aria-label="Image placeholder for Adaptive Bone Fixation Plate"]');
    expect(placeholders).toHaveLength(2);
  });

  it("renders a single placeholder when images array is empty", () => {
    const noImages = { ...sampleInnovation, images: [] };
    const { container } = renderExpanded({ innovation: noImages });
    const placeholders = container.querySelectorAll(`[aria-label="Image placeholder for ${noImages.name}"]`);
    expect(placeholders).toHaveLength(1);
  });

  it("passes layoutId to the content motion div", () => {
    const { container } = renderExpanded({ layoutId: "card-42" });
    const motionDiv = container.querySelector('[data-layoutid="card-42"]');
    expect(motionDiv).toBeInTheDocument();
  });

  it("has a dialog role with aria-modal", () => {
    renderExpanded();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  it("calls onClose when close button is clicked", () => {
    const { onClose } = renderExpanded();
    fireEvent.click(screen.getByLabelText("Close details"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when backdrop is clicked", () => {
    const { onClose, container } = renderExpanded();
    const backdrop = container.querySelector('[aria-hidden="true"]');
    fireEvent.click(backdrop!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape key is pressed", () => {
    const { onClose } = renderExpanded();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("pauses Lenis on mount and resumes on unmount", () => {
    const { unmount } = renderExpanded();
    expect(mockStop).toHaveBeenCalledTimes(1);
    unmount();
    expect(mockStart).toHaveBeenCalledTimes(1);
  });

  it("does not render specifications section when specs are empty", () => {
    const noSpecs = { ...sampleInnovation, specifications: {} };
    renderExpanded({ innovation: noSpecs });
    expect(screen.queryByText("Specifications")).not.toBeInTheDocument();
  });
});
