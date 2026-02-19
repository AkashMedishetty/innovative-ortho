# Design Document: Innovative Ortho

## Overview

Innovative Ortho is a Next.js (App Router) website with two pages: a visually stunning landing page and a catalog/listing page. The site uses a serverless architecture deployed on Vercel, with GSAP + ScrollTrigger for scroll animations, Lenis for smooth scrolling, Framer Motion for layout animations, and Tailwind CSS for styling. The design prioritizes premium aesthetics, smooth interactions, and mobile-first responsiveness with dark/light mode support.

### Key Technical Decisions

- **Next.js App Router**: Provides file-based routing, server components by default, and seamless Vercel deployment.
- **Client Components for Animation**: All animation-heavy sections (hero, sticky scroll, expanded view) are client components since they rely on browser APIs (GSAP, Framer Motion, Lenis).
- **Tailwind CSS + CSS Variables**: Color tokens defined as CSS custom properties enable smooth theme transitions and a single source of truth for the design system.
- **Static Sample Data**: Innovation data lives in a TypeScript file for now, with the data model designed to be easily swapped for an API or CMS later.

## Architecture

```mermaid
graph TD
    subgraph "Next.js App Router"
        Layout["RootLayout (server)"]
        Landing["/ Landing Page"]
        Catalog["/innovations Catalog Page"]
    end

    subgraph "Client Providers"
        ThemeProvider["ThemeProvider"]
        SmoothScrollProvider["LenisSmoothScrollProvider"]
    end

    subgraph "Landing Page Components (client)"
        Hero["HeroSection"]
        FloatingCards["FloatingCards3D"]
        StickyScroll["StickyScrollSection"]
        ExpandedView["ExpandedView (Framer Motion)"]
    end

    subgraph "Catalog Page Components (client)"
        SearchBar["SearchBar"]
        FilterPanel["FilterPanel"]
        ViewToggle["ViewToggle (grid/list)"]
        InnovationGrid["InnovationGrid"]
        CatalogCard["CatalogCard"]
    end

    subgraph "Shared Components"
        Navbar["Navbar"]
        ThemeToggle["ThemeToggle"]
        InnovationCard["InnovationCard"]
    end

    subgraph "Data Layer"
        InnovationData["innovations.ts (sample data)"]
        Types["types.ts (Innovation model)"]
    end

    Layout --> ThemeProvider --> SmoothScrollProvider
    SmoothScrollProvider --> Landing
    SmoothScrollProvider --> Catalog
    Layout --> Navbar
    Navbar --> ThemeToggle

    Landing --> Hero
    Hero --> FloatingCards
    FloatingCards --> InnovationCard
    Landing --> StickyScroll
    StickyScroll --> InnovationCard
    Landing --> ExpandedView

    Catalog --> SearchBar
    Catalog --> FilterPanel
    Catalog --> ViewToggle
    Catalog --> InnovationGrid
    InnovationGrid --> CatalogCard
    CatalogCard --> InnovationCard

    InnovationCard --> Types
    InnovationGrid --> InnovationData
    FloatingCards --> InnovationData
    StickyScroll --> InnovationData

```

## Components and Interfaces

### RootLayout (Server Component)

The root layout wraps the entire app with `ThemeProvider` and `LenisSmoothScrollProvider`. It sets up global fonts, metadata, and the `Navbar`.

```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={fontClasses}>
        <ThemeProvider>
          <LenisSmoothScrollProvider>
            <Navbar />
            <main>{children}</main>
          </LenisSmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### ThemeProvider

Manages dark/light mode state using `next-themes`. Reads system preference on first load, persists user choice to `localStorage`, and applies a `data-theme` attribute (or class) to `<html>` for Tailwind's `dark:` variant.

```tsx
interface ThemeContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
}
```

### LenisSmoothScrollProvider

Initializes Lenis on mount, synchronizes it with GSAP's ScrollTrigger via `ScrollTrigger.scrollerProxy` or Lenis's RAF loop, and exposes a `lenis` instance via context so other components can pause/resume scrolling (e.g., when Expanded_View opens).

```tsx
interface SmoothScrollContextValue {
  lenis: Lenis | null;
}
```

### Navbar

Fixed-position navigation bar. Contains site logo/name, links to Landing_Page (`/`) and Catalog_Page (`/innovations`), and the `ThemeToggle`. On mobile viewports, collapses into a hamburger menu with a slide-out drawer animated via Framer Motion.

### ThemeToggle

A button that calls `toggleTheme()` from ThemeProvider. Uses a sun/moon icon with a smooth rotation/morph transition.

### HeroSection

The top section of the landing page. Contains:
- Kinetic typography heading (animated with GSAP or Framer Motion — letters stagger in on load).
- A subtitle/tagline.
- The `FloatingCards3D` component as the visual centerpiece.

### FloatingCards3D

Renders a set of `InnovationCard` components positioned in a 3D CSS perspective space. Each card has:
- A random initial position (x, y, z) within bounds.
- A continuous GSAP animation loop applying subtle sinusoidal drift on x, y, z and slight rotation.
- `perspective` and `transform-style: preserve-3d` on the container.
- On hover: card scales up slightly and gains a subtle glow/shadow.
- On click: triggers the `ExpandedView` via Framer Motion `layoutId`.

```tsx
interface FloatingCardPosition {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
}
```

On mobile, the number of visible floating cards is reduced and drift amplitude is decreased for performance.

### ExpandedView

An `AnimatePresence` + `motion.div` overlay that shares a `layoutId` with the clicked `InnovationCard`. When triggered:
1. The card animates from its position/size to fill the viewport.
2. Background dims with a `motion.div` backdrop (opacity fade).
3. Lenis scrolling is paused.
4. Full innovation details are rendered inside.
5. Close on backdrop click, close button, or Escape key.
6. On close, the card animates back to its original position.

```tsx
interface ExpandedViewProps {
  innovation: Innovation;
  layoutId: string;
  onClose: () => void;
}
```

### StickyScrollSection

A GSAP ScrollTrigger-pinned section. Implementation:
1. The section has a tall scroll height (number of cards × viewport height).
2. `ScrollTrigger.create({ trigger, pin: true, scrub: true })` pins the section.
3. As the user scrolls through the pinned region, a progress value (0–1) maps to the current card index.
4. Cards transition in/out with opacity, scale, and y-translate animations driven by the scrub progress.

```tsx
interface StickyScrollSectionProps {
  innovations: Innovation[];
  onCardClick: (innovation: Innovation) => void;
}
```

### CatalogPage

The `/innovations` route. Contains `SearchBar`, `FilterPanel`, `ViewToggle`, and `InnovationGrid`. State management:

```tsx
interface CatalogState {
  searchQuery: string;
  activeFilters: {
    categories: string[];
    departments: string[];
    innovators: string[];
  };
  viewMode: "grid" | "list";
}
```

### FilterPanel

Renders filter groups (category, department, innovator) extracted from the innovation dataset. On mobile, renders inside a slide-out drawer. Each filter is a checkbox or chip toggle.

### SearchBar

A text input with debounced onChange (300ms). Filters innovations by matching query against `name`, `description`, and `category` fields (case-insensitive substring match).

### InnovationGrid

Renders filtered innovations as `CatalogCard` components in either grid or list layout. Uses Framer Motion `AnimatePresence` + `layout` for smooth reflow when items are filtered in/out.

### CatalogCard

A card component for the catalog page. Displays innovation name, category badge, innovator, and placeholder image. Hover effect: subtle lift + shadow. Click opens `ExpandedView`.

### InnovationCard (Shared)

The base card component used by both `FloatingCards3D` and `CatalogCard`. Renders the 1:2 portrait aspect ratio card with placeholder image area, title, and category. Accepts a `layoutId` prop for Framer Motion shared layout animations.

```tsx
interface InnovationCardProps {
  innovation: Innovation;
  layoutId: string;
  variant: "floating" | "catalog" | "sticky";
  onClick?: () => void;
}
```

## Data Models

### Innovation

```typescript
interface Innovation {
  id: string;
  name: string;
  description: string;
  innovator: string;
  department: string;
  category: string;
  specifications: Record<string, string>;
  images: string[];
}
```

### Sample Data Structure

```typescript
// data/innovations.ts
export const innovations: Innovation[] = [
  {
    id: "inno-001",
    name: "Adaptive Bone Fixation Plate",
    description: "A next-generation fixation plate that adapts to bone curvature...",
    innovator: "Dr. [name]",
    department: "Trauma & Reconstruction",
    category: "Instruments",
    specifications: {
      "Material": "Titanium Alloy Ti-6Al-4V",
      "Sizes Available": "Small, Medium, Large",
      "Screw Compatibility": "3.5mm, 4.5mm cortical"
    },
    images: ["/placeholder-1.jpg"]
  },
  // ... more sample innovations
];
```

### Filter Extraction

Filter options (categories, departments, innovators) are derived from the innovation dataset at render time:

```typescript
function extractFilterOptions(innovations: Innovation[]): FilterOptions {
  return {
    categories: [...new Set(innovations.map(i => i.category))],
    departments: [...new Set(innovations.map(i => i.department))],
    innovators: [...new Set(innovations.map(i => i.innovator))],
  };
}
```

### Search and Filter Logic

```typescript
function filterInnovations(
  innovations: Innovation[],
  query: string,
  filters: ActiveFilters
): Innovation[] {
  return innovations.filter(innovation => {
    const matchesSearch = query === "" || 
      innovation.name.toLowerCase().includes(query.toLowerCase()) ||
      innovation.description.toLowerCase().includes(query.toLowerCase()) ||
      innovation.category.toLowerCase().includes(query.toLowerCase());

    const matchesCategory = filters.categories.length === 0 ||
      filters.categories.includes(innovation.category);

    const matchesDepartment = filters.departments.length === 0 ||
      filters.departments.includes(innovation.department);

    const matchesInnovator = filters.innovators.length === 0 ||
      filters.innovators.includes(innovation.innovator);

    return matchesSearch && matchesCategory && matchesDepartment && matchesInnovator;
  });
}
```

### Theme Color Tokens

```css
:root {
  --color-bg-primary: #FAFAF9;
  --color-bg-secondary: #F5F5F4;
  --color-text-primary: #1C1917;
  --color-text-secondary: #57534E;
  --color-accent: #7C6F64;
  --color-border: #E7E5E4;
  --color-card-bg: #FFFFFF;
  --color-card-shadow: rgba(28, 25, 23, 0.08);
  --color-overlay: rgba(28, 25, 23, 0.6);
}

[data-theme="dark"] {
  --color-bg-primary: #0C0A09;
  --color-bg-secondary: #1C1917;
  --color-text-primary: #FAFAF9;
  --color-text-secondary: #A8A29E;
  --color-accent: #D6CFC7;
  --color-border: #292524;
  --color-card-bg: #1C1917;
  --color-card-shadow: rgba(0, 0, 0, 0.3);
  --color-overlay: rgba(0, 0, 0, 0.7);
}
```

### File Structure

```
app/
├── layout.tsx              # RootLayout with providers
├── page.tsx                # Landing page
├── innovations/
│   └── page.tsx            # Catalog page
├── globals.css             # Theme tokens, Tailwind base
components/
├── Navbar.tsx
├── ThemeToggle.tsx
├── ThemeProvider.tsx
├── LenisSmoothScrollProvider.tsx
├── HeroSection.tsx
├── FloatingCards3D.tsx
├── StickyScrollSection.tsx
├── ExpandedView.tsx
├── InnovationCard.tsx
├── CatalogCard.tsx
├── InnovationGrid.tsx
├── FilterPanel.tsx
├── SearchBar.tsx
├── ViewToggle.tsx
data/
├── innovations.ts          # Sample innovation data
types/
├── index.ts                # Innovation interface, filter types
lib/
├── filterInnovations.ts    # Search and filter logic
├── extractFilterOptions.ts # Filter option extraction
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Innovation JSON round-trip consistency

*For any* valid Innovation object, serializing it to JSON via `JSON.stringify` and deserializing it back via `JSON.parse` SHALL produce an object deeply equal to the original.

**Validates: Requirements 9.4**

### Property 2: Search results contain only matching innovations

*For any* set of Innovation objects and any non-empty search query string, every Innovation returned by `filterInnovations` with that query SHALL have its `name`, `description`, or `category` field contain the query as a case-insensitive substring.

**Validates: Requirements 5.3**

### Property 3: Expanded View renders all required Innovation fields

*For any* valid Innovation object, when rendered in the Expanded_View component, the rendered output SHALL contain the innovation's name, description, innovator, department, and all specification keys and values.

**Validates: Requirements 2.2**

### Property 4: Theme persistence round-trip

*For any* theme value ("light" or "dark"), persisting the theme to storage and reading it back SHALL return the same theme value.

**Validates: Requirements 6.4**

### Property 5: Innovation data model completeness

*For any* Innovation object in the dataset, the object SHALL have non-empty values for all required fields: id, name, description, innovator, department, category, and specifications SHALL be a non-null object, and images SHALL be a non-empty array.

**Validates: Requirements 9.1**

## Error Handling

### Search and Filter Edge Cases

- **Empty search query**: Return all innovations (no filtering applied).
- **No matching results**: Display empty-state message (Requirement 5.6). The `filterInnovations` function returns an empty array; the UI renders the empty-state component.
- **Special characters in search**: The search uses `String.includes()` for substring matching, which handles special characters naturally without regex issues.

### Theme Handling

- **No localStorage available** (SSR or private browsing): Fall back to system preference via `prefers-color-scheme` media query. `next-themes` handles this gracefully.
- **Invalid stored theme value**: Default to system preference.

### Animation Failures

- **GSAP/Lenis not loaded**: Components should render static content as a fallback. Use dynamic imports with `ssr: false` for animation libraries.
- **Reduced motion preference**: Respect `prefers-reduced-motion` media query by disabling or reducing animations.

### Data Issues

- **Missing Innovation fields**: TypeScript enforces the Innovation interface at compile time. Runtime rendering uses optional chaining for safety.
- **Empty innovations array**: Landing page shows a minimal hero without floating cards. Catalog page shows empty-state.

## Testing Strategy

### Unit Tests

Unit tests cover specific examples, edge cases, and component behavior:

- **filterInnovations**: Test with specific known inputs — empty query returns all, specific query returns expected subset, no matches returns empty array, multiple filters combine correctly.
- **extractFilterOptions**: Test that it extracts unique categories, departments, and innovators from sample data.
- **Theme toggle**: Test that toggling switches between light and dark.
- **Innovation data validation**: Test that sample data conforms to the Innovation interface.

### Property-Based Tests

Property-based tests use `fast-check` to verify universal properties across randomly generated inputs.

**Library**: `fast-check` (TypeScript/JavaScript property-based testing library)
**Configuration**: Minimum 100 iterations per property test.

Each property test references its design document property:

- **Feature: innovative-ortho, Property 1: Innovation JSON round-trip consistency** — Generate random Innovation objects, serialize/deserialize, assert deep equality.
- **Feature: innovative-ortho, Property 2: Search results contain only matching innovations** — Generate random innovation arrays and search queries, assert all results match.
- **Feature: innovative-ortho, Property 3: Expanded View renders all required Innovation fields** — Generate random Innovation objects, render ExpandedView, assert all fields present in output.
- **Feature: innovative-ortho, Property 4: Theme persistence round-trip** — Generate random theme values, persist and read back, assert equality.
- **Feature: innovative-ortho, Property 5: Innovation data model completeness** — Generate random Innovation objects, assert all required fields are non-empty.

### Test Organization

```
__tests__/
├── lib/
│   ├── filterInnovations.test.ts        # Unit tests for filter logic
│   ├── filterInnovations.property.test.ts # Property tests for filter logic
│   ├── extractFilterOptions.test.ts     # Unit tests for filter extraction
│   └── innovation.property.test.ts      # Property tests for data model (Properties 1, 5)
├── components/
│   ├── ExpandedView.test.tsx            # Unit + property tests for expanded view (Property 3)
│   └── ThemeToggle.test.tsx             # Unit + property tests for theme (Property 4)
```
