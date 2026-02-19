"use client";

interface ViewToggleProps {
  viewMode: "grid" | "list";
  onToggle: (mode: "grid" | "list") => void;
}

export function ViewToggle({ viewMode, onToggle }: ViewToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-[var(--color-border)] overflow-hidden">
      <button
        onClick={() => onToggle("grid")}
        aria-label="Grid view"
        className="inline-flex items-center justify-center h-11 w-11 transition-colors duration-200
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        style={{
          backgroundColor: viewMode === "grid" ? "var(--color-accent)" : "var(--color-card-bg)",
          color: viewMode === "grid" ? "var(--color-bg-primary)" : "var(--color-text-secondary)",
        }}
      >
        <GridIcon />
      </button>
      <button
        onClick={() => onToggle("list")}
        aria-label="List view"
        className="inline-flex items-center justify-center h-11 w-11 transition-colors duration-200
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        style={{
          backgroundColor: viewMode === "list" ? "var(--color-accent)" : "var(--color-card-bg)",
          color: viewMode === "list" ? "var(--color-bg-primary)" : "var(--color-text-secondary)",
        }}
      >
        <ListIcon />
      </button>
    </div>
  );
}

function GridIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}
