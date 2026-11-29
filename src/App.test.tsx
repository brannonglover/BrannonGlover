import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { experience, links } from "./data/profile";

describe("App", () => {
  it("leads with the current Warner Bros. Discovery role", () => {
    render(<App />);
    const jobs = within(screen.getByRole("region", { name: "Experience" })).getAllByRole(
      "heading",
      { level: 3 },
    );
    expect(jobs[0]).toHaveTextContent("Warner Bros. Discovery");
    expect(jobs[0]).toHaveTextContent("Current");
    expect(screen.getByText(/Senior Web Developer at/)).toHaveTextContent(
      "Warner Bros. Discovery",
    );
  });

  it("lists every employer", () => {
    render(<App />);
    for (const job of experience) {
      expect(screen.getAllByText(job.company, { exact: false }).length).toBeGreaterThan(0);
    }
  });

  it("opens social links safely in a new tab", () => {
    render(<App />);
    for (const link of links) {
      const a = screen.getByRole("link", { name: new RegExp(`^${link.name} `) });
      expect(a).toHaveAttribute("href", link.url);
      expect(a).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("offers the résumé download", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: /download résumé/i })).toHaveAttribute(
      "href",
      "/Brannon-Glover-Resume.pdf",
    );
  });

  it("switches between light and dark from the footer and remembers it", () => {
    localStorage.clear();
    render(<App />);
    const toggle = screen.getByRole("button", { name: /switch to dark mode/i });
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    fireEvent.click(screen.getByRole("button", { name: /switch to light mode/i }));
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
