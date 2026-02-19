import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ThemeToggle } from "./ThemeToggle";
import { ThemeProvider } from "next-themes";

// Mock matchMedia for jsdom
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

function renderWithTheme(defaultTheme: string = "light") {
  return render(
    <ThemeProvider attribute="data-theme" defaultTheme={defaultTheme} enableSystem={false} forcedTheme={undefined}>
      <ThemeToggle />
    </ThemeProvider>
  );
}

describe("ThemeToggle", () => {
  it("renders a toggle button", () => {
    renderWithTheme();
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("has an accessible aria-label", async () => {
    renderWithTheme("light");
    // Before mount, the label is generic
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label");
  });

  it("renders a placeholder before hydration (mounted=false)", () => {
    // On initial render before useEffect fires, the icon area should be an empty span
    const { container } = renderWithTheme();
    const button = screen.getByRole("button");
    // The button should exist and be clickable
    expect(button).toBeInTheDocument();
  });

  it("shows moon icon in light mode after mount", async () => {
    renderWithTheme("light");
    // After mount, useEffect sets mounted=true
    await act(async () => {});
    const button = screen.getByRole("button");
    // In light mode, the moon icon should be shown (to switch to dark)
    const svg = button.querySelector("svg");
    expect(svg).toBeInTheDocument();
    // Moon icon has a path element
    expect(svg?.querySelector("path")).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Switch to dark mode");
  });

  it("shows sun icon in dark mode after mount", async () => {
    renderWithTheme("dark");
    await act(async () => {});
    const button = screen.getByRole("button");
    const svg = button.querySelector("svg");
    expect(svg).toBeInTheDocument();
    // Sun icon has circle + line elements
    expect(svg?.querySelector("circle")).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Switch to light mode");
  });

  it("toggles theme when clicked", async () => {
    renderWithTheme("light");
    await act(async () => {});
    const button = screen.getByRole("button");
    // Initially light mode -> shows moon icon
    expect(button).toHaveAttribute("aria-label", "Switch to dark mode");

    await act(async () => {
      fireEvent.click(button);
    });

    // After click, should switch to dark mode -> shows sun icon
    expect(button).toHaveAttribute("aria-label", "Switch to light mode");
  });

  it("applies rotation transition styles to the icon wrapper", async () => {
    renderWithTheme("light");
    await act(async () => {});
    const button = screen.getByRole("button");
    const iconWrapper = button.querySelector("span");
    expect(iconWrapper).toBeInTheDocument();
    // Should have transition classes for smooth rotation
    expect(iconWrapper?.className).toContain("transition-transform");
    expect(iconWrapper?.className).toContain("duration-500");
  });

  it("has focus-visible ring for keyboard accessibility", () => {
    renderWithTheme();
    const button = screen.getByRole("button");
    expect(button.className).toContain("focus-visible:ring-2");
  });
});
