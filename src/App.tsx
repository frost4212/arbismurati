import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Toolkit } from "./components/Toolkit";
import { person, projects, toolkit } from "./data/portfolio";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
      <Header person={person} />
      <main id="top" tabIndex={-1}>
        <Hero person={person} />
        <Projects projects={projects} profileUrl={person.profileUrl} />
        <Toolkit groups={toolkit} />
        <Contact person={person} />
      </main>
      <Footer person={person} />
    </>
  );
}
