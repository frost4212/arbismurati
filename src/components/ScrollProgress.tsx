import { useEffect, useRef } from "react";
import { calculateScrollProgress } from "../lib/scroll";

export function ScrollProgress() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = track.current;
    const fill = progress?.firstElementChild;
    if (!progress || !(fill instanceof HTMLElement)) return;

    let previous = 0;
    const update = () => {
      const value = calculateScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        document.documentElement.clientHeight,
      );
      if (value === previous) return;
      previous = value;
      progress.setAttribute("aria-valuenow", String(value));
      fill.style.transform = `scaleX(${value / 100})`;
    };

    update();
    const contentSize =
      typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
    contentSize?.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      contentSize?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="progress-track"
      ref={track}
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <span />
    </div>
  );
}
