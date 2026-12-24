import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { experience, profile, skills } from "@/content/profile";
import { coldStartNote, projects } from "@/content/projects";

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
      experience.liveApp,
      experience.pullRequests,
      ...projects.flatMap((project) => [project.repository, project.demo]),
    ];
    links.forEach((link) => expect(new URL(link).protocol).toBe("https:"));
  });

  it("lists the featured projects in the intended order", () => {
    expect(projects.slice(0, 4).map((project) => project.slug)).toEqual(["trustlens", "relaydesk", "sourceledger", "skillswap"]);
    expect(projects.map((project) => project.slug)).toEqual(expect.arrayContaining(["jobtrail", "studybridge"]));
  });

  it("fills in every field that the cards and detail pages show", () => {
    projects.forEach((project) => {
      [project.name, project.kind, project.summary, project.problem, project.contribution].forEach((text) => expect(text.trim()).not.toBe(""));
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.repository).toMatch(/^https:\/\/github\.com\/mahsanasiry\//);
    });
  });

  it("warns about slow first loads on the free Render demos", () => {
    const slow = projects.filter((project) => project.coldStart);
    expect(slow.map((project) => project.slug).sort()).toEqual(["studybridge", "trustlens"]);
    slow.forEach((project) => expect(new URL(project.demo).hostname).toMatch(/\.onrender\.com$/));
    expect(coldStartNote).toMatch(/first load/);
  });

  it("describes availability without claiming internship experience", () => {
    expect(profile.availability).toBe("Open to remote junior roles and freelance projects");
    const everyText = JSON.stringify({ profile, experience, projects });
    expect(everyText).not.toMatch(/intern/i);
  });

  it("presents the Chingu work as a volunteer team project", () => {
    expect(experience.role).toBe("Frontend Developer (Volunteer)");
    expect(experience.volunteerNote).toMatch(/volunteer team project in the Chingu Voyage program/);
    expect(experience.liveApp).toBe("https://event-planner-app-team23.netlify.app/");
  });

  it("lists the full SkillSwap stack and says it uses a mock API", () => {
    const skillswap = projects.find((project) => project.slug === "skillswap");
    expect(skillswap?.stack).toEqual([
      "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "TanStack Query", "React Hook Form",
      "Zod", "Mock Service Worker (MSW)", "Vitest", "React Testing Library", "axe-core", "GitHub Actions",
    ]);
    expect(skillswap?.summary).toMatch(/mock REST API/);
    expect(skillswap?.summary).toMatch(/no production backend or real authentication/);
  });

  it("lists axe-core under testing and quality", () => {
    expect(skills.find((skill) => skill.group === "Testing and quality")?.items).toContain("axe-core");
  });

  it("ships the résumé file that the download link points to", () => {
    expect(existsSync(`public${profile.resume}`)).toBe(true);
  });
});
