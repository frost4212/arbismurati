import type { ToolkitGroup } from "../data/portfolio";
import { collegeEducation } from "../data/education";

export function Toolkit({ groups }: { groups: readonly ToolkitGroup[] }) {
  const { institution, degree, fieldOfStudy, startDate, endDate } = collegeEducation;

  return (
    <section
      className="section about"
      id="toolkit"
      aria-labelledby="about-title"
      data-section-label="About"
    >
      <div className="container about-layout">
        <div className="about-copy">
          <h2 id="about-title">About me</h2>
          <p>
            I study software development at the {institution}. My projects have
            taken me from designing a database-backed food site to building a
            Python pipeline that turns grades into charts and rankings.
          </p>
          <div className="about-education">
            <span>{institution}</span>
            <p>{degree} in {fieldOfStudy}, {startDate}–{endDate}</p>
          </div>
        </div>
        <div className="toolkit">
          <h3>Toolkit</h3>
          <dl className="toolkit-list">
            {groups.map(({ label, items }) => (
              <div className="toolkit-row" key={label}>
                <dt>{label}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
