import type { Project } from "../data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { TrackerWalkthrough } from "./TrackerWalkthrough";

export function ProjectFeature({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;

  return (
    <article
      className="project"
      id={project.slug}
      aria-labelledby={titleId}
    >
      <ProjectVisual visual={project.visual} />
      <div className="project-copy">
        <p className="project-discipline">{project.discipline}</p>
        <h3 id={titleId}>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-decision">{project.decision}</p>
        <div className="action-row project-links">
          {project.liveUrl && (
            <a
              className="button button-demo"
              href={project.liveUrl}
              aria-label={`Live demo for ${project.title}`}
            >
              Live demo
            </a>
          )}
          <a
            className="text-link"
            href={project.repositoryUrl}
            aria-label={`Source code for ${project.title}`}
          >
            Source code
          </a>
        </div>
        <details className="project-details">
          <summary>Implementation notes</summary>
          <ul>
            {project.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <p className="project-stack">Built with {project.stack.join(", ")}.</p>
        </details>
        {project.visual === "tracker" && (
          <details className="project-details project-walkthrough">
            <summary>Try the walkthrough</summary>
            <TrackerWalkthrough />
          </details>
        )}
      </div>
    </article>
  );
}
