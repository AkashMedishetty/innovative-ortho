import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Navbar } from "./Navbar";
import { ThemeProvider } from "next-themes";

// Mock framer-motion to avoid animation issues in tests
jest.mock("framer-motion", () => {
  const React = require("react");
  return {
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    motion: {
      div: React.forwardRef(
        ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>, ref: React.Ref<HTMLDivElement>) => (
          <div ref={ref} {...props}>{children}</div>
        )
      ),
    },
  };
});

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

function renderNavbar() {
  return render(
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
      <Navbar />
    </ThemeProvider>
  );
}

describe("Navbar", () => {
  it("renders the site name as a link to home", () => {
    renderNavbar();
    const logo = screen.getByText("Innovative Ortho");
    expect(logo).toBeInTheDocument();
    expect(logo.closest("a")).toHaveAttribute("href", "/");
  });

  it("renders desktop navigation links", () => {
    renderNavbar();
    const homeLink = screen.getByRole("link", { name: "Home" });
    const catalogLink = screen.getByRole("link", { name: "Catalog" });
    expect(homeLink).toHaveAttribute("href", "/");
    expect(catalogLink).toHaveAttribute("href", "/innovations");
  });

  it("renders the ThemeToggle", () => {
    renderNavbar();
    // ThemeToggle renders buttons with aria-label "Switch to dark mode" (one desktop, one mobile)
    const toggleButtons = screen.getAllByRole("button", { name: /switch to/i });
    expect(toggleButtons.length).toBeGreaterThanOrEqual(1);
  });

  it("renders a hamburger menu button for mobile", () => {
    renderNavbar();
    const hamburger = screen.getByRole("button", { name: "Open menu" });
    expect(hamburger).toBeInTheDocument();
  });

  it("opens the drawer when hamburger is clicked", async () => {
    renderNavbar();
    const hamburger = screen.getByRole("button", { name: "Open menu" });

    await act(async () => {
      fireEvent.click(hamburger);
    });

    // Drawer should show close button and nav links
    const closeButton = screen.getByRole("button", { name: "Close menu" });
    expect(closeButton).toBeInTheDocument();
  });

  it("closes the drawer when close button is clicked", async () => {
    renderNavbar();
    const hamburger = screen.getByRole("button", { name: "Open menu" });

    await act(async () => {
      fireEvent.click(hamburger);
    });

    const closeButton = screen.getByRole("button", { name: "Close menu" });
    await act(async () => {
      fireEvent.click(closeButton);
    });

    // Close button should no longer be in the document
    expect(screen.queryByRole("button", { name: "Close menu" })).not.toBeInTheDocument();
  });

  it("closes the drawer when a nav link inside it is clicked", async () => {
    renderNavbar();
    const hamburger = screen.getByRole("button", { name: "Open menu" });

    await act(async () => {
      fireEvent.click(hamburger);
    });

    // The drawer has its own set of links; click one of them
    // There are multiple "Home" links (desktop + drawer), get all and click the drawer one
    const homeLinks = screen.getAllByRole("link", { name: "Home" });
    const drawerHomeLink = homeLinks[homeLinks.length - 1];

    await act(async () => {
      fireEvent.click(drawerHomeLink);
    });

    expect(screen.queryByRole("button", { name: "Close menu" })).not.toBeInTheDocument();
  });

  it("has proper fixed positioning class", () => {
    const { container } = renderNavbar();
    const nav = container.querySelector("nav");
    expect(nav?.className).toContain("fixed");
  });

  it("has backdrop blur styling", () => {
    const { container } = renderNavbar();
    const nav = container.querySelector("nav");
    expect(nav?.className).toContain("backdrop-blur");
  });

  it("has proper z-index to stay above content", () => {
    const { container } = renderNavbar();
    const nav = container.querySelector("nav");
    expect(nav?.className).toContain("z-50");
  });

  it("uses serif font for the site name", () => {
    renderNavbar();
    const logo = screen.getByText("Innovative Ortho");
    expect(logo.className).toContain("font-serif");
  });
});
