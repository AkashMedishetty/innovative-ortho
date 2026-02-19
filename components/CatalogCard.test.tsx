import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { CatalogCard, CatalogCardProps } from "./CatalogCard";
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
      },
      ref: React.Ref<HTMLDivElement>
    ) {
      const { layoutId, whileHover, whileTap, layout, ...rest } = props;
      return <div ref={ref} data-layoutid={layoutId} {...rest} />;
    }),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const sampleInnovation: Innovation = {
  id: "inno-test",
  name: "Test Fixation Plate",
  description: "A test innovation for unit testing purposes.",
  innovator: "Dr. Test",
  department: "Testing",
  category: "Instruments",
  specifications: { Material: "Titanium" },
  images: ["/placeholder.jpg"],
};

function renderCard(overrides: Partial<CatalogCardProps> = {}) {
  const defaultProps: CatalogCardProps = {
    innovation: sampleInnovation,
    layoutId: "catalog-test",
    onClick: jest.fn(),
    ...overrides,
  };
  return render(<CatalogCard {...defaultProps} />);
}

describe("CatalogCard", () => {
  it("renders the innovation name via InnovationCard", () => {
    renderCard();
    expect(screen.getByText("Test Fixation Plate")).toBeInTheDocument();
  });

  it("renders the innovator name", () => {
    renderCard();
    expect(screen.getByText("by Dr. Test")).toBeInTheDocument();
  });

  it("renders a short description", () => {
    renderCard();
    expect(
      screen.getByText("A test innovation for unit testing purposes.")
    ).toBeInTheDocument();
  });

  it("renders the category badge from InnovationCard", () => {
    renderCard();
    expect(screen.getByText("Instruments")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    renderCard({ onClick: handleClick });
    const article = screen.getByRole("article");
    fireEvent.click(article);
    expect(handleClick).toHaveBeenCalled();
  });

  it("has an accessible aria-label with name and innovator", () => {
    renderCard();
    expect(
      screen.getByLabelText("Test Fixation Plate by Dr. Test")
    ).toBeInTheDocument();
  });

  it("passes layoutId to the inner InnovationCard", () => {
    const { container } = renderCard({ layoutId: "catalog-inno-001" });
    const layoutIdElements = container.querySelectorAll("[data-layoutid]");
    const hasLayoutId = Array.from(layoutIdElements).some(
      (el) => el.getAttribute("data-layoutid") === "catalog-inno-001"
    );
    expect(hasLayoutId).toBe(true);
  });
});
