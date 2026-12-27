import { describe, expect, it } from "vitest";
import { person, projects, toolkit } from "../src/data/portfolio";

describe("portfolio content", () => {
  it("identifies Arbis without fictional personal details", () => {
    expect(person).toMatchObject({
      name: "Arbis Murati",
      role: "Software Development Student",
      profileUrl: "https://github.com/frost4212",
      internshipSeason: "Summer 2027",
    });
  });

  it("lists the three verified public projects", () => {
    expect(
      projects.map(({ title, repositoryUrl }) => ({ title, repositoryUrl })),
    ).toEqual([
      {
        title: "Internship Tracker",
        repositoryUrl: "https://github.com/frost4212/internship-tracker",
      },
      {
        title: "StudentEats",
        repositoryUrl: "https://github.com/frost4212/StudentEats",
      },
      {
        title: "Student Performance Analysis System",
        repositoryUrl:
          "https://github.com/frost4212/Student-Performance-Analysis-System",
      },
    ]);
    expect(projects[0].liveUrl).toBe(
      "https://internship-tracker-coral-kappa.vercel.app/",
    );
    expect(projects[1].liveUrl).toBeUndefined();
    expect(projects[2].liveUrl).toBeUndefined();
  });

  it("includes the principal technologies used in the projects", () => {
    expect(toolkit.flatMap(({ items }) => [...items])).toEqual(
      expect.arrayContaining(["JavaScript", "Node.js", "PHP", "PostgreSQL", "Python", "pandas"]),
    );
  });
});
