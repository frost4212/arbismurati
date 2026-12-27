export type ProjectVisual = "tracker" | "student-eats" | "analysis";

export type Project = {
  slug: string;
  title: string;
  discipline: string;
  summary: string;
  decision: string;
  details: readonly string[];
  stack: readonly string[];
  repositoryUrl: string;
  liveUrl?: string;
  visual: ProjectVisual;
};

export type ToolkitGroup = {
  label: string;
  items: readonly string[];
};

export const person = {
  name: "Arbis Murati",
  role: "Software Development Student",
  profileUrl: "https://github.com/frost4212",
  githubUsername: "frost4212",
  email: "arbismurati018@gmail.com",
  internshipSeason: "Summer 2027",
  introduction:
    "I study software development at the University of Malta. I enjoy figuring out how a system works and how to make it easier to maintain.",
} as const;

export const projects: readonly Project[] = [
  {
    slug: "internship-tracker",
    title: "Internship Tracker",
    discipline: "Full-stack web app",
    summary:
      "Search for internships, save promising roles, and follow each application from your shortlist to a decision.",
    decision: "I kept application notes in browser storage so they stay on the device.",
    details: [
      "An Express endpoint fetches Adzuna listings by keyword, country, and location.",
      "Browser storage keeps saved roles, dates, private notes, and application status on the device.",
      "The dashboard counts applications by status, and axe checks cover the interface.",
    ],
    stack: ["JavaScript", "Node.js", "Express", "Adzuna API"],
    repositoryUrl: "https://github.com/frost4212/internship-tracker",
    liveUrl: "https://internship-tracker-coral-kappa.vercel.app/",
    visual: "tracker",
  },
  {
    slug: "student-eats",
    title: "StudentEats",
    discipline: "Database-backed web app",
    summary:
      "A food site that helps students find affordable dishes, save favourites, and share a shortlist by email.",
    decision: "I used PHP sessions so favourites persist as visitors browse and filter the menu.",
    details: [
      "PHP sessions hold favourites as visitors browse and filter the menu.",
      "Reusable Twig templates render dish pages backed by PostgreSQL through PDO.",
      "Server-side forms validate bookings, queries, and complaints.",
    ],
    stack: ["PHP", "Twig", "PostgreSQL", "Supabase", "JavaScript"],
    repositoryUrl: "https://github.com/frost4212/StudentEats",
    visual: "student-eats",
  },
  {
    slug: "student-performance-analysis",
    title: "Student Performance Analysis System",
    discipline: "Python data analysis",
    summary:
      "A Python pipeline that turns synthetic grade records into weighted results, resit trends, and charts.",
    decision: "I tracked first sittings and resits separately so I could compare how scores changed.",
    details: [
      "Python calculates weighted grades from CSV records, and pandas summarizes the results.",
      "Resit logic flags low scores and compares outcomes between exam sittings.",
      "matplotlib exports exam trends, score distributions, scatter plots, and rankings.",
    ],
    stack: ["Python", "pandas", "matplotlib", "CSV", "Unit testing"],
    repositoryUrl:
      "https://github.com/frost4212/Student-Performance-Analysis-System",
    visual: "analysis",
  },
] as const;

export const toolkit = [
  {
    label: "Web development",
    items: ["JavaScript", "HTML", "CSS", "Node.js", "Express", "PHP", "Twig"],
  },
  {
    label: "Data and storage",
    items: ["Python", "pandas", "matplotlib", "PostgreSQL", "Supabase"],
  },
  {
    label: "Practice",
    items: ["REST APIs", "Browser storage", "Unit testing", "Accessibility"],
  },
  {
    label: "Other languages",
    items: ["Java", "C#"],
  },
] as const satisfies readonly ToolkitGroup[];
