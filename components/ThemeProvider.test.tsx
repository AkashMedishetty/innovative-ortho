import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "./ThemeProvider";

// Mock matchMedia for jsdom (required by next-themes)
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe("ThemeProvider", () => {
  it("renders children correctly", () => {
    render(
      <ThemeProvider>
        <div data-testid="child">Hello</div>
      </ThemeProvider>
    );
    expect(screen.getByTestId("child")).toHaveTextContent("Hello");
  });

  it("renders without crashing with dark default theme", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <div>Content</div>
      </ThemeProvider>
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("accepts and passes through custom props", () => {
    render(
      <ThemeProvider forcedTheme="light">
        <div data-testid="forced">Forced light</div>
      </ThemeProvider>
    );
    expect(screen.getByTestId("forced")).toBeInTheDocument();
  });
});
