import trackerDesktop from "../assets/tracker-saved.webp";
import trackerMobile from "../assets/tracker-search-mobile.webp";
import studentEats from "../assets/studenteats-menu.webp";
import scoreDistribution from "../assets/exam-score-distribution.webp";
import type { ProjectVisual as VisualKind } from "../data/portfolio";

export function ProjectVisual({ visual }: { visual: VisualKind }) {
  if (visual === "tracker") {
    return (
      <div className="project-art tracker-art">
        <div className="tracker-composition">
          <img
            className="tracker-desktop"
            src={trackerDesktop}
            width="1040"
            height="740"
            alt="Internship Tracker’s saved applications page with search and status labels"
            decoding="async"
          />
          <img
            className="tracker-mobile"
            src={trackerMobile}
            width="320"
            height="651"
            alt="Internship Tracker’s search form and results on mobile"
            decoding="async"
          />
        </div>
      </div>
    );
  }

  if (visual === "student-eats") {
    return (
      <div className="project-art eats-art">
        <img
          src={studentEats}
          width="1120"
          height="638"
          alt="StudentEats menu showing Margherita pizza, penne arrabbiata, and a crispy chicken burger"
          fetchPriority="low"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <figure className="project-art analysis-art">
      <img
        src={scoreDistribution}
        width="1680"
        height="960"
        alt="Histogram showing the frequency of synthetic exam scores from 0 to 100"
        fetchPriority="low"
        decoding="async"
      />
      <figcaption>Exam score distribution exported from a run with 5,000 synthetic students.</figcaption>
    </figure>
  );
}
