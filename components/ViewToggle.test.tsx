import { render, screen, fireEvent } from "@testing-library/react";
import { ViewToggle } from "./ViewToggle";

describe("ViewToggle", () => {
  it("renders grid and list buttons", () => {
    render(<ViewToggle viewMode="grid" onToggle={() => {}} />);
    expect(screen.getByLabelText("Grid view")).toBeInTheDocument();
    expect(screen.getByLabelText("List view")).toBeInTheDocument();
  });

  it("applies accent background to the active grid button", () => {
    render(<ViewToggle viewMode="grid" onToggle={() => {}} />);
    const gridBtn = screen.getByLabelText("Grid view");
    expect(gridBtn.style.backgroundColor).toBe("var(--color-accent)");
    const listBtn = screen.getByLabelText("List view");
    expect(listBtn.style.backgroundColor).toBe("var(--color-card-bg)");
  });

  it("applies accent background to the active list button", () => {
    render(<ViewToggle viewMode="list" onToggle={() => {}} />);
    const listBtn = screen.getByLabelText("List view");
    expect(listBtn.style.backgroundColor).toBe("var(--color-accent)");
    const gridBtn = screen.getByLabelText("Grid view");
    expect(gridBtn.style.backgroundColor).toBe("var(--color-card-bg)");
  });

  it("calls onToggle with 'grid' when grid button is clicked", () => {
    const onToggle = jest.fn();
    render(<ViewToggle viewMode="list" onToggle={onToggle} />);
    fireEvent.click(screen.getByLabelText("Grid view"));
    expect(onToggle).toHaveBeenCalledWith("grid");
  });

  it("calls onToggle with 'list' when list button is clicked", () => {
    const onToggle = jest.fn();
    render(<ViewToggle viewMode="grid" onToggle={onToggle} />);
    fireEvent.click(screen.getByLabelText("List view"));
    expect(onToggle).toHaveBeenCalledWith("list");
  });
});
