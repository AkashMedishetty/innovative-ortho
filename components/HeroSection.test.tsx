import React from "react";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "./HeroSection";
import { Innovation } from "@/types";

// Mock framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    span: React.forwardRef(function MotionSpan(
      props: React.HTMLAttributes<HTMLSpanElement> & {
        custom?: number;
        variants?: unknown;
        initial?: string;
        animate?: string;
      },
      ref: React.Ref<HTMLSpanElement>
    ) {
      const { custom, variants, initial, animate, ...rest } = props;
      return <span ref={ref} {...rest} />;
    }),
    p: React.forwardRef(function MotionP(
      props: React.HTMLAttributes<HTMLParagraphElement> & {
        variants?: unknown;
        initial?: string;
        animate?: string;
      },
      ref: React.Ref<HTMLParagraphElement>
    ) {
      const { variants, initial, animate, ...rest } = props;
      return <p ref={ref} {...rest} />;
    }),
  },
}));

// Mock FloatingCards3D to avoid GSAP/browser API dependencies
jest.mock("./FloatingCards3D", () => ({
  FloatingCards3D: ({ innovations, onCardClick }: { innovations: Innovation[]; onCardClick: (i: Innovation) => void }) => (
    <div data-testid="floating-cards-mock">
      {innovations.map((inn) => (
        <button key={inn.id} data-testid={`mock-card-${inn.id}`} onClick={() => onCardClick(inn)}>
          {inn.name}
        </button>
      ))}
    </div>
  ),
}));

const sampleInnovations: Innovation[] = [
  {
    id: "inno-001",
    name: "Adaptive Bone Fixation Plate",
    description: "A next-generation fixation plate.",
    innovator: "Dr. Test",
    department: "Trauma",
    category: "Instruments",
    specifications: { Material: "Titanium" },
    images: ["/placeholder.jpg"],
  },
  {
    id: "inno-002",
    name: "Smart Knee Implant",
    description: "An IoT-enabled knee implant.",
    innovator: "Dr. Test2",
    department: "Joint Replacement",
    category: "Implants",
    specifications: { Connectivity: "Bluetooth" },
    images: ["/placeholder2.jpg"],
  },
];

describe("HeroSection", () => {
  const mockOnCardClick = jest.fn();

  beforeEach(() => {
    mockOnCardClick.mockClear();
  });

  it("renders the hero section container", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    expect(screen.getByTestId("hero-section")).toBeInTheDocument();
  });

  it("renders the heading with all letters of 'Innovative Ortho'", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveAttribute("aria-label", "Innovative Ortho");
    expect(heading.textContent?.replace(/\u00A0/g, " ")).toBe("Innovative Ortho");
  });

  it("renders the subtitle tagline", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    expect(
      screen.getByText("Pioneering the Future of Orthopedic Excellence")
    ).toBeInTheDocument();
  });

  it("renders FloatingCards3D with innovations", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    expect(screen.getByTestId("floating-cards-mock")).toBeInTheDocument();
    expect(screen.getByTestId("mock-card-inno-001")).toBeInTheDocument();
    expect(screen.getByTestId("mock-card-inno-002")).toBeInTheDocument();
  });

  it("passes onCardClick through to FloatingCards3D", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    screen.getByTestId("mock-card-inno-001").click();
    expect(mockOnCardClick).toHaveBeenCalledWith(sampleInnovations[0]);
  });

  it("uses serif font class on the heading", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("font-serif");
  });

  it("renders with full viewport height", () => {
    render(<HeroSection innovations={sampleInnovations} onCardClick={mockOnCardClick} />);
    const section = screen.getByTestId("hero-section");
    expect(section.className).toContain("min-h-screen");
  });
});
