import type { person as profile } from "../data/portfolio";

export function Contact({ person }: { person: typeof profile }) {
  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
      data-section-label="Contact"
    >
      <div className="container contact-layout">
        <div className="contact-copy">
          <h2 id="contact-title">Get in touch</h2>
          <p>I’m looking for a software development internship in {person.internshipSeason.toLowerCase()}.</p>
        </div>
        <div className="contact-links">
          <a className="contact-email text-link" href={`mailto:${person.email}`}>{person.email}</a>
          <a className="text-link" href={person.profileUrl}>GitHub / {person.githubUsername}</a>
        </div>
      </div>
    </section>
  );
}
