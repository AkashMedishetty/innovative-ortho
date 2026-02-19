import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { FilterPanel } from "./FilterPanel";
import type { FilterOptions, ActiveFilters } from "@/types";

// Mock framer-motion to avoid animation issues in tests
jest.mock("framer-motion", () => {
  const React = require("react");
  return {
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    motion: {
      div: React.forwardRef(
        (props: Record<string, unknown>, ref: React.Ref<HTMLDivElement>) => {
          const { initial, animate, exit, transition, ...rest } = props;
          return <div ref={ref} {...rest} />;
        }
      ),
    },
  };
});

const sampleOptions: FilterOptions = {
  categories: ["Instruments", "Techniques", "Research"],
  departments: ["Trauma", "Spine", "Sports Medicine"],
  innovators: ["Dr. Smith", "Dr. Jones"],
};

const emptyFilters: ActiveFilters = {
  categories: [],
  departments: [],
  innovators: [],
};

describe("FilterPanel", () => {
  it("renders all three filter groups on desktop", () => {
    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={emptyFilters}
        onFilterChange={jest.fn()}
      />
    );

    expect(screen.getByText("Categories")).toBeInTheDocument();
    expect(screen.getByText("Departments")).toBeInTheDocument();
    expect(screen.getByText("Innovators")).toBeInTheDocument();
  });

  it("renders all filter option chips", () => {
    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={emptyFilters}
        onFilterChange={jest.fn()}
      />
    );

    expect(screen.getAllByText("Instruments").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Techniques").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Research").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Trauma").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Dr. Smith").length).toBeGreaterThanOrEqual(1);
  });

  it("calls onFilterChange when a chip is toggled on", () => {
    const onChange = jest.fn();
    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={emptyFilters}
        onFilterChange={onChange}
      />
    );

    // Click the first "Instruments" chip found
    const chips = screen.getAllByText("Instruments");
    fireEvent.click(chips[0]);

    expect(onChange).toHaveBeenCalledWith({
      categories: ["Instruments"],
      departments: [],
      innovators: [],
    });
  });

  it("calls onFilterChange to remove a filter when toggled off", () => {
    const onChange = jest.fn();
    const activeWithCategory: ActiveFilters = {
      categories: ["Instruments"],
      departments: [],
      innovators: [],
    };

    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={activeWithCategory}
        onFilterChange={onChange}
      />
    );

    const chips = screen.getAllByText("Instruments");
    fireEvent.click(chips[0]);

    expect(onChange).toHaveBeenCalledWith({
      categories: [],
      departments: [],
      innovators: [],
    });
  });

  it("marks active chips with aria-pressed=true", () => {
    const activeFilters: ActiveFilters = {
      categories: ["Instruments"],
      departments: [],
      innovators: ["Dr. Smith"],
    };

    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={activeFilters}
        onFilterChange={jest.fn()}
      />
    );

    const pressedButtons = screen.getAllByRole("button", { pressed: true });
    const pressedLabels = pressedButtons.map((b) => b.textContent);
    expect(pressedLabels).toContain("Instruments");
    expect(pressedLabels).toContain("Dr. Smith");
  });

  it("renders a mobile Filters trigger button", () => {
    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={emptyFilters}
        onFilterChange={jest.fn()}
      />
    );

    expect(screen.getByLabelText("Open filters")).toBeInTheDocument();
  });

  it("opens the mobile drawer when Filters button is clicked", async () => {
    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={emptyFilters}
        onFilterChange={jest.fn()}
      />
    );

    const trigger = screen.getByLabelText("Open filters");
    await act(async () => {
      fireEvent.click(trigger);
    });

    // Drawer should now show a dialog with a close button
    expect(screen.getByLabelText("Close filters")).toBeInTheDocument();
  });

  it("closes the mobile drawer when close button is clicked", async () => {
    render(
      <FilterPanel
        filterOptions={sampleOptions}
        activeFilters={emptyFilters}
        onFilterChange={jest.fn()}
      />
    );

    const trigger = screen.getByLabelText("Open filters");
    await act(async () => {
      fireEvent.click(trigger);
    });

    const closeBtn = screen.getByLabelText("Close filters");
    await act(async () => {
      fireEvent.click(closeBtn);
    });

    expect(screen.queryByLabelText("Close filters")).not.toBeInTheDocument();
  });

  it("does not render a filter group when options are empty", () => {
    const sparseOptions: FilterOptions = {
      categories: ["Instruments"],
      departments: [],
      innovators: [],
    };

    render(
      <FilterPanel
        filterOptions={sparseOptions}
        activeFilters={emptyFilters}
        onFilterChange={jest.fn()}
      />
    );

    // Categories should render, but Departments and Innovators groups should not
    expect(screen.getAllByText("Categories").length).toBeGreaterThanOrEqual(1);
    // The legends for empty groups should not appear
    expect(screen.queryAllByText("Departments")).toHaveLength(0);
    expect(screen.queryAllByText("Innovators")).toHaveLength(0);
  });
});
