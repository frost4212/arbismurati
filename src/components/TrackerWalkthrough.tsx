import { useEffect, useRef, useState } from "react";

const steps = [
  { name: "Search", status: "New result", caption: "Find a role in the search results." },
  { name: "Shortlist", status: "Saved", caption: "Save the listing to your shortlist." },
  { name: "Track", status: "Applied", caption: "Update the status after you apply." },
] as const;

export function TrackerWalkthrough() {
  const [scrollStep, setScrollStep] = useState(0);
  const [selectedStep, setSelectedStep] = useState<number>();
  const region = useRef<HTMLElement>(null);
  const stepIndex = selectedStep ?? scrollStep;
  const step = steps[stepIndex];

  useEffect(() => {
    const element = region.current;
    if (!element || typeof window.matchMedia !== "function" || selectedStep !== undefined) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const disclosure = element.closest("details");

    const syncStep = () => {
      const progress = window.innerHeight * 0.76 - element.getBoundingClientRect().top;
      setScrollStep(motion.matches ? 0 : progress >= 120 ? 2 : progress >= 48 ? 1 : 0);
    };

    function stopTracking() {
      window.removeEventListener("scroll", syncStep);
      motion.removeEventListener("change", syncStep);
    }

    function updateTracking() {
      if (disclosure && !disclosure.open) {
        stopTracking();
        return;
      }
      syncStep();
      window.addEventListener("scroll", syncStep, { passive: true });
      motion.addEventListener("change", syncStep);
    }

    updateTracking();
    disclosure?.addEventListener("toggle", updateTracking);
    return () => {
      disclosure?.removeEventListener("toggle", updateTracking);
      stopTracking();
    };
  }, [selectedStep]);

  return (
    <section className="walkthrough" ref={region} aria-labelledby="walkthrough-title">
      <div className="walkthrough-header">
        <h2 id="walkthrough-title">Internship Tracker walkthrough</h2>
        <span>Sample listing</span>
      </div>
      <div className="walkthrough-steps" role="group" aria-label="Walkthrough steps">
        {steps.map(({ name }, index) => (
          <button
            type="button"
            key={name}
            aria-pressed={stepIndex === index}
            onClick={() => setSelectedStep(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="walkthrough-stage" data-step={stepIndex}>
        <div className="walkthrough-lanes" aria-hidden="true">
          <div>Search results</div>
          <div>Saved applications</div>
        </div>
        <div className="walkthrough-listing">
          <div className="listing-copy">
            <p>Software Engineering Intern</p>
            <p>Example listing · Malta</p>
          </div>
          <span className="listing-status">{step.status}</span>
        </div>
      </div>
      <p className="walkthrough-caption">{step.caption}</p>
    </section>
  );
}
