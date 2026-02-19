import React from "react";
import { render, screen } from "@testing-library/react";

// All mocks must be self-contained since jest.mock is hoisted
jest.mock("@studio-freight/lenis", () => {
  const instance = {
    on: jest.fn(),
    raf: jest.fn(),
    destroy: jest.fn(),
    stop: jest.fn(),
    start: jest.fn(),
  };
  const LenisMock = jest.fn().mockImplementation(() => instance);
  (LenisMock as unknown as Record<string, unknown>).__instance = instance;
  return { __esModule: true, default: LenisMock };
});

jest.mock("gsap", () => {
  const ticker = {
    add: jest.fn(),
    remove: jest.fn(),
    lagSmoothing: jest.fn(),
  };
  return {
    __esModule: true,
    default: {
      registerPlugin: jest.fn(),
      ticker,
    },
  };
});

jest.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { update: jest.fn() },
}));

// Import after mocks are set up
import {
  LenisSmoothScrollProvider,
  useSmoothScroll,
} from "./LenisSmoothScrollProvider";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";

function getLenisInstance() {
  return (Lenis as unknown as Record<string, unknown>).__instance as Record<string, jest.Mock>;
}

function TestConsumer() {
  const { lenis } = useSmoothScroll();
  return <div data-testid="lenis-status">{lenis ? "initialized" : "null"}</div>;
}

describe("LenisSmoothScrollProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders children", () => {
    render(
      <LenisSmoothScrollProvider>
        <div data-testid="child">Hello</div>
      </LenisSmoothScrollProvider>
    );
    expect(screen.getByTestId("child")).toHaveTextContent("Hello");
  });

  it("initializes Lenis and exposes it via context", () => {
    render(
      <LenisSmoothScrollProvider>
        <TestConsumer />
      </LenisSmoothScrollProvider>
    );
    expect(screen.getByTestId("lenis-status")).toHaveTextContent("initialized");
  });

  it("syncs Lenis scroll events with ScrollTrigger.update", () => {
    render(
      <LenisSmoothScrollProvider>
        <div>Content</div>
      </LenisSmoothScrollProvider>
    );
    const instance = getLenisInstance();
    expect(instance.on).toHaveBeenCalledWith("scroll", expect.any(Function));
  });

  it("adds a GSAP ticker callback to drive Lenis RAF", () => {
    render(
      <LenisSmoothScrollProvider>
        <div>Content</div>
      </LenisSmoothScrollProvider>
    );
    expect(gsap.ticker.add).toHaveBeenCalledWith(expect.any(Function));
  });

  it("cleans up Lenis and ticker on unmount", () => {
    const { unmount } = render(
      <LenisSmoothScrollProvider>
        <div>Content</div>
      </LenisSmoothScrollProvider>
    );
    unmount();
    const instance = getLenisInstance();
    expect(instance.destroy).toHaveBeenCalled();
    expect(gsap.ticker.remove).toHaveBeenCalledWith(expect.any(Function));
  });
});

describe("useSmoothScroll", () => {
  it("returns null lenis when used outside provider", () => {
    render(<TestConsumer />);
    expect(screen.getByTestId("lenis-status")).toHaveTextContent("null");
  });
});
