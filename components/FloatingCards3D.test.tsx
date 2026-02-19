import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { FloatingCards3D } from "./FloatingCards3D";
import { Innovation } from "@/types";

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

// Mock gsap
const mockKill = jest.fn();
const mockSet = jest.fn();
const mockTo = jest.fn(() => ({ kill: mockKill }));

jest.mock("gsap", () => ({
  __esModule: true,
  default: {
    set: (...args: unknown[]) => mockSet(...args),
    to: (...args: unknown[]) => mockTo(...args),
  },
}));

function createInnovation(id: string): Innovation {
  return {
    id,
    name: `Innovation ${id}`,
    description: `Description for ${id}`,
    innovator: "Dr. Test",
    department: "Testing",
    category: "Instruments",
    specifications: { Material: "Titanium" },
    images: ["/placeholder.jpg"],
  };
}

const sampleInnovations = Array.from({ length: 10 }, (_, i) =>
  createInnovation(`inno-${i + 1}`)
);

function setWindowWidth(width: number) {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: width,
  });
}

describe("FloatingCards3D", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setWindowWidth(1024);
  });

  it("renders the 3D container with perspective", () => {
    render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    const container = screen.getByTestId("floating-cards-container");
    expect(container).toBeInTheDocument();
    expect(container.style.perspective).toBe("1200px");
  });

  it("renders preserve-3d on the inner wrapper", () => {
    const { container } = render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    const inner = container.querySelector('[style*="preserve-3d"]');
    expect(inner).toBeInTheDocument();
  });

  it("renders 8 cards on desktop", () => {
    setWindowWidth(1024);
    render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    const wrappers = screen.getAllByTestId(/^floating-card-wrapper-/);
    expect(wrappers).toHaveLength(8);
  });

  it("renders 4 cards on mobile", () => {
    setWindowWidth(600);
    render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    const wrappers = screen.getAllByTestId(/^floating-card-wrapper-/);
    expect(wrappers).toHaveLength(4);
  });

  it("calls onCardClick with the correct innovation when a card is clicked", () => {
    const handleClick = jest.fn();
    render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={handleClick} />
    );
    const firstCard = screen.getByText("Innovation inno-1");
    fireEvent.click(firstCard);
    expect(handleClick).toHaveBeenCalledWith(sampleInnovations[0]);
  });

  it("passes unique layoutIds to each card", () => {
    const { container } = render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    const layoutIds = Array.from(
      container.querySelectorAll("[data-layoutid]")
    ).map((el) => el.getAttribute("data-layoutid"));

    const uniqueIds = new Set(layoutIds);
    expect(uniqueIds.size).toBe(layoutIds.length);
  });

  it("initializes GSAP animations with gsap.set and gsap.to", () => {
    render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    // 8 cards on desktop = 8 gsap.set + 8 gsap.to calls
    expect(mockSet).toHaveBeenCalledTimes(8);
    expect(mockTo).toHaveBeenCalledTimes(8);
  });

  it("configures GSAP tweens with repeat:-1 and yoyo:true for continuous drift", () => {
    render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    const firstToCall = mockTo.mock.calls[0];
    const tweenConfig = firstToCall[1] as Record<string, unknown>;
    expect(tweenConfig.repeat).toBe(-1);
    expect(tweenConfig.yoyo).toBe(true);
    expect(tweenConfig.ease).toBe("sine.inOut");
  });

  it("cleans up GSAP tweens on unmount", () => {
    const { unmount } = render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    unmount();
    expect(mockKill).toHaveBeenCalled();
  });

  it("updates card count when window resizes from desktop to mobile", () => {
    setWindowWidth(1024);
    const { rerender } = render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    expect(screen.getAllByTestId(/^floating-card-wrapper-/)).toHaveLength(8);

    act(() => {
      setWindowWidth(600);
      window.dispatchEvent(new Event("resize"));
    });

    rerender(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    expect(screen.getAllByTestId(/^floating-card-wrapper-/)).toHaveLength(4);
  });

  it("uses variant='floating' for all cards", () => {
    const { container } = render(
      <FloatingCards3D innovations={sampleInnovations} onCardClick={jest.fn()} />
    );
    // floating variant applies w-40 class
    const cards = container.querySelectorAll(".w-40");
    expect(cards.length).toBe(8);
  });

  it("handles empty innovations array gracefully", () => {
    render(
      <FloatingCards3D innovations={[]} onCardClick={jest.fn()} />
    );
    const wrappers = screen.queryAllByTestId(/^floating-card-wrapper-/);
    expect(wrappers).toHaveLength(0);
  });

  it("handles fewer innovations than card count", () => {
    const fewInnovations = sampleInnovations.slice(0, 3);
    render(
      <FloatingCards3D innovations={fewInnovations} onCardClick={jest.fn()} />
    );
    const wrappers = screen.getAllByTestId(/^floating-card-wrapper-/);
    expect(wrappers).toHaveLength(3);
  });
});
