import { ScrollProgress } from "./ScrollProgress";
import { useActiveSection } from "../hooks/useActiveSection";

type HeaderProps = {
  person: { name: string };
};

const links = [
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#toolkit" },
  { label: "Contact", hash: "#contact" },
];

const sectionIds = ["hero", "work", "toolkit", "contact"] as const;

export function Header({ person }: HeaderProps) {
  const activeSection = useActiveSection(sectionIds);

  return (
    <header className="topbar">
      <ScrollProgress />
      <div className="container topbar-inner">
        <a className="mark" href={import.meta.env.BASE_URL} aria-label={`${person.name}, home`}>
          <span className="mark-symbol" aria-hidden="true">am<span>.</span></span>
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          {links.map(({ label, hash }) => (
            <a
              key={hash}
              href={hash}
              aria-current={activeSection === label ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
