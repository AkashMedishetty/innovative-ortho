import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { InnovationCard, InnovationCardProps } from "./InnovationCard";
import { Innovation } from "@/types";

// Mock framer-motion to render plain divs with props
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

function renderCard(overrides: Partial<InnovationCardProps> = {}) {
  const props: InnovationCardProps = {
    innovation: sampleInnovation,
    layoutId: "card-test",
    variant: "catalog",
    ...overrides,
  };
  return render(<InnovationCard {...props} />);
}

describe("InnovationCard", () => {
  it("renders the innovation name", () => {
    renderCard();
    expect(screen.getByText("Test Fixation Plate")).toBeInTheDocument();
  });

  it("renders the category badge", () => {
    renderCard();
    expect(screen.getByText("Instruments")).toBeInTheDocument();
  });

  it("passes layoutId to the motion div", () => {
    const { container } = renderCard({ layoutId: "hero-card-1" });
    const motionDiv = container.firstElementChild;
    expect(motionDiv).toHaveAttribute("data-layoutid", "hero-card-1");
  });

  it("has an accessible aria-label with the innovation name", () => {
    renderCard();
    expect(
      screen.getByRole("button", { name: /View details for Test Fixation Plate/i })
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    renderCard({ onClick: handleClick });
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on Enter key press", () => {
    const handleClick = jest.fn();
    renderCard({ onClick: handleClick });
    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on Space key press", () => {
    const handleClick = jest.fn();
    renderCard({ onClick: handleClick });
    fireEvent.keyDown(screen.getByRole("button"), { key: " " });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not throw when onClick is undefined and card is clicked", () => {
    renderCard({ onClick: undefined });
    expect(() => fireEvent.click(screen.getByRole("button"))).not.toThrow();
  });

  it("applies 1:2 portrait aspect ratio class", () => {
    const { container } = renderCard();
    const card = container.firstElementChild;
    expect(card?.className).toContain("aspect-[1/2]");
  });

  it("applies variant-specific styles for floating", () => {
    const { container } = renderCard({ variant: "floating" });
    const card = container.firstElementChild;
    // floating variant uses w-40 at base
    expect(card?.className).toContain("w-40");
  });

  it("applies variant-specific styles for catalog", () => {
    const { container } = renderCard({ variant: "catalog" });
    const card = container.firstElementChild;
    expect(card?.className).toContain("w-full");
  });

  it("applies variant-specific styles for sticky", () => {
    const { container } = renderCard({ variant: "sticky" });
    const card = container.firstElementChild;
    expect(card?.className).toContain("w-64");
  });

  it("has a placeholder image gradient area", () => {
    const { container } = renderCard();
    const gradientDiv = container.querySelector(".bg-gradient-to-br");
    expect(gradientDiv).toBeInTheDocument();
  });

  it("is focusable via tabIndex", () => {
    renderCard();
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("tabindex", "0");
  });
});
