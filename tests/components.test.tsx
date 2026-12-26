import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import App from "../src/App";

describe("portfolio page", () => {
  it("introduces Arbis and presents all three verified projects", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Arbis Murati" }),
    ).toBeVisible();
    expect(screen.getByText("Software development student")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Internship Tracker" }),
    ).toBeVisible();
    expect(screen.getByRole("heading", { name: "StudentEats" })).toBeVisible();
    expect(
      screen.getByRole("heading", {
        name: "Student Performance Analysis System",
      }),
    ).toBeVisible();
  });

  it("renders verified links without placeholder targets", () => {
    render(<App />);
    const links = screen.getAllByRole("link");
    expect(links.every((link) => link.getAttribute("href") !== "#")).toBe(
      true,
    );
    const tracker = within(screen.getByRole("article", { name: "Internship Tracker" }));
    expect(tracker.getByRole("link", { name: /source code/i })).toHaveAttribute(
      "href",
      "https://github.com/frost4212/internship-tracker",
    );
    expect(
      tracker.getByRole("link", { name: /live demo/i }),
    ).toHaveAttribute(
      "href",
      "https://internship-tracker-coral-kappa.vercel.app/",
    );
  });

  it("uses semantic landmarks and has no automated axe violations", async () => {
    const { container } = render(<App />);
    expect(screen.getByRole("banner")).toBeVisible();
    expect(screen.getByRole("main")).toBeVisible();
    expect(screen.getByRole("contentinfo")).toBeVisible();
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
