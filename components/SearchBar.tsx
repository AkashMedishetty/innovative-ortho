"use client";

import { useState, useEffect, useRef } from "react";

export interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  // Sync local state when parent value changes (e.g. external reset)
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounce: call parent onChange 300ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      onChangeRef.current(localValue);
    }, 300);
    return () => clearTimeout(timer);
  }, [localValue]);

  return (
    <div className="relative w-full max-w-md">
      <SearchIcon />
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder="Search innovations..."
        aria-label="Search innovations"
        className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card-bg)]
          py-3 pl-10 pr-4 text-sm text-[var(--color-text-primary)]
          placeholder:text-[var(--color-text-secondary)]
          transition-colors duration-200
          focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
      />
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-secondary)]"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
