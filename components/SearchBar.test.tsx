import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { SearchBar } from "./SearchBar";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("SearchBar", () => {
  it("renders a text input with placeholder", () => {
    render(<SearchBar value="" onChange={jest.fn()} />);
    const input = screen.getByPlaceholderText("Search innovations...");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("type", "text");
  });

  it("has an accessible aria-label", () => {
    render(<SearchBar value="" onChange={jest.fn()} />);
    const input = screen.getByLabelText("Search innovations");
    expect(input).toBeInTheDocument();
  });

  it("renders a search icon", () => {
    const { container } = render(<SearchBar value="" onChange={jest.fn()} />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("displays the initial value from props", () => {
    render(<SearchBar value="bone plate" onChange={jest.fn()} />);
    const input = screen.getByPlaceholderText("Search innovations...");
    expect(input).toHaveValue("bone plate");
  });

  it("updates local input immediately on typing", () => {
    render(<SearchBar value="" onChange={jest.fn()} />);
    const input = screen.getByPlaceholderText("Search innovations...");
    fireEvent.change(input, { target: { value: "titanium" } });
    expect(input).toHaveValue("titanium");
  });

  it("debounces onChange by 300ms", () => {
    const handleChange = jest.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByPlaceholderText("Search innovations...");

    // Initial mount triggers onChange with "" after 300ms
    act(() => { jest.advanceTimersByTime(300); });
    handleChange.mockClear();

    fireEvent.change(input, { target: { value: "plate" } });

    // Should not call onChange immediately
    expect(handleChange).not.toHaveBeenCalledWith("plate");

    // Advance 299ms — still not called
    act(() => { jest.advanceTimersByTime(299); });
    expect(handleChange).not.toHaveBeenCalledWith("plate");

    // Advance 1 more ms (total 300ms) — now called
    act(() => { jest.advanceTimersByTime(1); });
    expect(handleChange).toHaveBeenCalledWith("plate");
  });

  it("resets debounce timer on rapid typing", () => {
    const handleChange = jest.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByPlaceholderText("Search innovations...");

    // Clear initial mount callback
    act(() => { jest.advanceTimersByTime(300); });
    handleChange.mockClear();

    fireEvent.change(input, { target: { value: "t" } });
    act(() => { jest.advanceTimersByTime(100); });

    fireEvent.change(input, { target: { value: "ti" } });
    act(() => { jest.advanceTimersByTime(100); });

    fireEvent.change(input, { target: { value: "tit" } });
    act(() => { jest.advanceTimersByTime(100); });

    // 300ms haven't passed since last change, so no call yet
    expect(handleChange).not.toHaveBeenCalledWith("tit");

    // Wait remaining 200ms
    act(() => { jest.advanceTimersByTime(200); });
    expect(handleChange).toHaveBeenCalledWith("tit");
    // Should only have been called once with the final value
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it("syncs local state when parent value prop changes", () => {
    const { rerender } = render(<SearchBar value="old" onChange={jest.fn()} />);
    const input = screen.getByPlaceholderText("Search innovations...");
    expect(input).toHaveValue("old");

    rerender(<SearchBar value="new" onChange={jest.fn()} />);
    expect(input).toHaveValue("new");
  });
});
