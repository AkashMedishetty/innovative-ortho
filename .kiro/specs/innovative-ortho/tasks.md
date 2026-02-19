# Implementation Plan: Innovative Ortho

## Overview

Build a premium Next.js (App Router) website with two pages — a landing page with 3D floating cards, GSAP sticky scroll, and Framer Motion expand animations, and a catalog page with search/filter. Uses Tailwind CSS, Lenis smooth scroll, GSAP ScrollTrigger, Framer Motion, and dark/light mode via next-themes. TypeScript throughout, fast-check for property-based tests.

## Tasks

- [x] 1. Initialize project and set up core infrastructure
  - [x] 1.1 Scaffold Next.js App Router project with TypeScript and Tailwind CSS
    - Initialize with `create-next-app` using App Router, TypeScript, Tailwind
    - Install dependencies: `gsap`, `@studio-freight/lenis`, `framer-motion`, `next-themes`, `fast-check`
    - _Requirements: 4.1, 8.1, 8.2_
  - [x] 1.2 Create the Innovation type definitions and sample data
    - Create `types/index.ts` with `Innovation`, `ActiveFilters`, `FilterOptions`, `CatalogState` interfaces
    - Create `data/innovations.ts` with 8-10 sample Innovation objects covering multiple categories, departments, and innovators
    - _Requirements: 9.1, 9.2, 9.3_
  - [ ]* 1.3 Write property tests for Innovation data model
    - **Property 1: Innovation JSON round-trip consistency**
    - **Property 5: Innovation data model completeness**
    - **Validates: Requirements 9.4, 9.1**
  - [x] 1.4 Set up global CSS with theme color tokens
    - Create `globals.css` with CSS custom properties for light and dark mode color tokens
    - Configure Tailwind to use CSS variable-based colors
    - _Requirements: 8.2, 6.2_

- [x] 2. Implement theme and smooth scroll providers
  - [x] 2.1 Create ThemeProvider using next-themes
    - Wrap app in `ThemeProvider` from `next-themes` with system preference detection and localStorage persistence
    - _Requirements: 6.2, 6.3, 6.4_
  - [x] 2.2 Create ThemeToggle component
    - Sun/moon icon button with smooth rotation transition
    - _Requirements: 6.1, 6.2_
  - [ ]* 2.3 Write property test for theme persistence
    - **Property 4: Theme persistence round-trip**
    - **Validates: Requirements 6.4**
  - [x] 2.4 Create LenisSmoothScrollProvider
    - Initialize Lenis on mount, sync with GSAP ScrollTrigger, expose lenis instance via context for pause/resume
    - _Requirements: 4.1, 4.2, 4.3_
  - [x] 2.5 Create RootLayout wiring providers together
    - Set up `app/layout.tsx` with ThemeProvider, LenisSmoothScrollProvider, global fonts, and metadata
    - _Requirements: 6.1, 4.1_

- [x] 3. Implement Navbar and site navigation
  - [x] 3.1 Create Navbar component
    - Fixed-position nav with site name/logo, links to `/` and `/innovations`, ThemeToggle
    - Mobile hamburger menu with Framer Motion slide-out drawer
    - _Requirements: 10.1, 10.3, 10.4, 7.4_

- [x] 4. Checkpoint - Verify infrastructure
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Build Landing Page hero section
  - [x] 5.1 Create InnovationCard shared component
    - 1:2 portrait aspect ratio card with placeholder image area, title, category badge
    - Accept `variant` prop for floating/catalog/sticky styling, `layoutId` for Framer Motion
    - Hover micro-interactions (scale, shadow)
    - _Requirements: 1.2, 8.3, 8.4_
  - [x] 5.2 Create FloatingCards3D component
    - Position cards in 3D CSS perspective space with random initial positions
    - GSAP animation loop for sinusoidal drift on x, y, z and slight rotation
    - Reduce card count and drift amplitude on mobile
    - On click, set selected innovation for ExpandedView
    - _Requirements: 1.1, 1.3, 1.4, 7.2_
  - [x] 5.3 Create HeroSection with kinetic typography
    - Animated heading with staggered letter entrance (GSAP or Framer Motion)
    - Subtitle/tagline
    - Integrate FloatingCards3D as visual centerpiece
    - _Requirements: 1.5_
  - [x] 5.4 Create ExpandedView component
    - Framer Motion AnimatePresence + motion.div with shared layoutId
    - Display all innovation fields: name, description, innovator, department, images, specifications
    - Backdrop dimming, scroll lock (pause Lenis), close on backdrop click / close button / Escape key
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 4.3_
  - [ ]* 5.5 Write property test for ExpandedView field rendering
    - **Property 3: Expanded View renders all required Innovation fields**
    - **Validates: Requirements 2.2**

- [x] 6. Build GSAP Sticky Scroll Section
  - [x] 6.1 Create StickyScrollSection component
    - GSAP ScrollTrigger pinned section with tall scroll height
    - Progress-based card transitions (opacity, scale, y-translate) driven by scrub
    - Unpin after all cards displayed
    - On card click, trigger ExpandedView
    - _Requirements: 3.1, 3.2, 3.3_
  - [x] 6.2 Assemble Landing Page
    - Wire HeroSection, StickyScrollSection, and ExpandedView together in `app/page.tsx`
    - Manage selected innovation state for ExpandedView
    - _Requirements: 1.1, 3.1_

- [x] 7. Checkpoint - Verify landing page
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Build Catalog Page
  - [x] 8.1 Create filterInnovations and extractFilterOptions utility functions
    - Implement search (case-insensitive substring match on name, description, category) and multi-filter logic
    - Implement filter option extraction from innovation dataset
    - _Requirements: 5.3, 5.2_
  - [ ]* 8.2 Write property test for search filtering
    - **Property 2: Search results contain only matching innovations**
    - **Validates: Requirements 5.3**
  - [ ]* 8.3 Write unit tests for filterInnovations edge cases
    - Empty query returns all, no matches returns empty, combined filters work correctly
    - _Requirements: 5.3, 5.6_
  - [x] 8.4 Create SearchBar component
    - Text input with debounced onChange (300ms)
    - _Requirements: 5.3_
  - [x] 8.5 Create FilterPanel component
    - Filter groups for category, department, innovator with checkbox/chip toggles
    - Mobile: slide-out drawer via Framer Motion
    - _Requirements: 5.2, 7.4_
  - [x] 8.6 Create ViewToggle component
    - Grid/list view toggle button
    - _Requirements: 5.5_
  - [x] 8.7 Create CatalogCard and InnovationGrid components
    - CatalogCard: card for catalog with hover lift + shadow, click opens ExpandedView
    - InnovationGrid: renders filtered innovations in grid or list layout with AnimatePresence for smooth reflow
    - Empty-state message when no results
    - _Requirements: 5.1, 5.4, 5.6, 8.3, 8.4_
  - [x] 8.8 Assemble Catalog Page
    - Wire SearchBar, FilterPanel, ViewToggle, InnovationGrid, and ExpandedView in `app/innovations/page.tsx`
    - Manage CatalogState (searchQuery, activeFilters, viewMode)
    - _Requirements: 5.1, 5.2, 5.3, 5.5_

- [x] 9. Responsive and mobile polish
  - [x] 9.1 Implement mobile-first responsive adjustments
    - Ensure all layouts adapt for mobile, tablet, desktop
    - Floating cards reduce count on mobile, catalog collapses to single column
    - Filter panel uses drawer on mobile, navbar uses hamburger menu
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  - [x] 9.2 Add prefers-reduced-motion support
    - Disable or reduce GSAP and Framer Motion animations when user prefers reduced motion
    - _Requirements: 8.4_

- [x] 10. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties using fast-check
- Unit tests validate specific examples and edge cases
- All animation-heavy components are client components (`"use client"`)
- Sample data uses placeholder images — real content to be added later
