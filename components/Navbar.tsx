"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/innovations", label: "Catalog" },
];

const themeColors = {
  light: { bg: "#FAFAF9", overlay: "rgba(28,25,23,0.6)", border: "#E7E5E4", navBg: "rgba(250,250,249,0.85)" },
  dark: { bg: "#0C0A09", overlay: "rgba(0,0,0,0.7)", border: "#292524", navBg: "rgba(12,10,9,0.85)" },
};

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const colors = themeColors[mounted && resolvedTheme === "dark" ? "dark" : "light"];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between
        px-6 py-4 backdrop-blur-md border-b transition-colors duration-300"
      style={{
        backgroundColor: colors.navBg,
        borderColor: colors.border,
      }}
    >
      {/* Site name / logo */}
      <Link
        href="/"
        className="font-serif text-xl font-bold text-[var(--color-text-primary)]
          hover:text-[var(--color-accent)] transition-colors duration-200"
      >
        Innovative Ortho
      </Link>

      {/* Desktop nav links + theme toggle */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-[var(--color-text-secondary)]
              hover:text-[var(--color-text-primary)] transition-colors duration-200"
          >
            {link.label}
          </Link>
        ))}
        <ThemeToggle />
      </div>

      {/* Mobile: theme toggle + hamburger button */}
      <div className="flex md:hidden items-center gap-2">
        <ThemeToggle />
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full
            text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]
            transition-colors duration-200 focus:outline-none focus-visible:ring-2
            focus-visible:ring-[var(--color-accent)]"
        >
          <HamburgerIcon />
        </button>
      </div>

      {/* Mobile slide-out drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 40,
                backgroundColor: colors.overlay,
              }}
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                zIndex: 50,
                height: "100%",
                width: "16rem",
                backgroundColor: colors.bg,
                borderLeft: `1px solid ${colors.border}`,
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                display: "flex",
                flexDirection: "column" as const,
              }}
            >
              {/* Close button */}
              <div className="flex justify-end p-4">
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full
                    text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]
                    transition-colors duration-200 focus:outline-none focus-visible:ring-2
                    focus-visible:ring-[var(--color-accent)]"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Drawer nav links */}
              <div className="flex flex-col gap-2 px-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="text-lg font-medium py-4 text-[var(--color-text-secondary)]
                      hover:text-[var(--color-text-primary)] transition-colors duration-200
                      border-b border-[var(--color-border)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HamburgerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
