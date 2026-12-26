import type { Project } from "../data/portfolio";
import { ProjectFeature } from "./ProjectFeature";

export function Projects({
  projects,
  profileUrl,
}: {
  projects: readonly Project[];
  profileUrl: string;
}) {
  return (
    <section
      className="section projects"
      id="work"
      aria-labelledby="work-title"
      data-section-label="Work"
    >
      <div className="container">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <a className="button button-outline" href={profileUrl}>GitHub profile</a>
        </div>
        <nav className="project-index" aria-label="Project index">
          {projects.map(({ slug, title, visual }) => (
            <a key={slug} href={`#${slug}`} className={`index-link index-${visual}`}>
              <span className="index-tile" aria-hidden="true" />
              {title}
            </a>
          ))}
        </nav>
        <div className="work-list">
          {projects.map((project) => (
            <ProjectFeature key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
