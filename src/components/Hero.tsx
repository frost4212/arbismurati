import type { person as profile } from "../data/portfolio";

export function Hero({ person }: { person: typeof profile }) {
  return (
    <section
      className="hero"
      id="hero"
      aria-labelledby="hero-title"
      data-section-label="Home"
    >
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-role">{person.role}</p>
          <h1 id="hero-title">{person.name}</h1>
          <p className="hero-intro">{person.introduction}</p>
          <div className="action-row hero-actions">
            <a className="button button-primary" href="#work">Explore my work</a>
            <a className="text-link" href={`mailto:${person.email}`}>Email me</a>
          </div>
          <p className="availability">Seeking a {person.internshipSeason.toLowerCase()} internship</p>
        </div>
      </div>
    </section>
  );
}
