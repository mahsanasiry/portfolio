import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { experience, profile } from "@/content/profile";
import { projects } from "@/content/projects";

describe("portfolio content", () => {
  it("gives every project a unique, URL-safe slug", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9-]+$/));
  });

  it("uses https for every external link", () => {
    const links = [
      profile.github,
      profile.linkedin,
      experience.repository,
      experience.pullRequests,
      ...projects.flatMap((project) => [project.repository, project.demo]),
    ];
    links.forEach((link) => expect(new URL(link).protocol).toBe("https:"));
  });

  it("ships the résumé file that the download link points to", () => {
    expect(existsSync(`public${profile.resume}`)).toBe(true);
  });
});
