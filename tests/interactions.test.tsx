import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScrollProgress } from "../src/components/ScrollProgress";
import { useActiveSection } from "../src/hooks/useActiveSection";
import { calculateScrollProgress } from "../src/lib/scroll";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("scroll enhancements", () => {
  it("calculates a clamped reading percentage", () => {
    expect(calculateScrollProgress(250, 1500, 1000)).toBe(50);
    expect(calculateScrollProgress(-20, 1500, 1000)).toBe(0);
    expect(calculateScrollProgress(900, 1500, 1000)).toBe(100);
    expect(calculateScrollProgress(0, 900, 1000)).toBe(0);
  });

  it("updates the progress element after scrolling", () => {
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(1500);
    vi.spyOn(document.documentElement, "clientHeight", "get").mockReturnValue(1000);
    vi.spyOn(window, "scrollY", "get").mockReturnValue(250);
    render(<ScrollProgress />);
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
  });

  it("publishes the label of the current section as the reader scrolls", () => {
    vi.stubGlobal("innerHeight", 900);
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(2000);

    function Probe() {
      const active = useActiveSection(["top", "work"]);
      return <output>{active}</output>;
    }

    render(
      <>
        <section id="top" data-section-label="Introduction" />
        <section id="work" data-section-label="Work" />
        <Probe />
      </>,
    );
    const work = document.getElementById("work")!;
    const bounds = vi.spyOn(work, "getBoundingClientRect");
    bounds.mockReturnValue(new DOMRect(0, 600, 320, 500));
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(screen.getByText("Introduction")).toBeVisible();

    bounds.mockReturnValue(new DOMRect(0, 210, 320, 500));
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(screen.getByText("Work")).toBeVisible();
  });
});
