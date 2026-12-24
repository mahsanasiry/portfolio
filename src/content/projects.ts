export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  stack: string[];
  repository: string;
  demo: string;
  demoNote?: string;
  /** True when the live demo runs on a free instance that sleeps between visits. */
  coldStart?: boolean;
};

export const coldStartNote = "The demo runs on a free instance, so the first load can take up to a minute.";

export const projects: Project[] = [
  {
    slug: "trustlens",
    name: "TrustLens",
    kind: "Evidence transparency",
    summary: "A platform that shows where a claim came from, which sources support or contradict it and how the evidence changed over time. It never labels a claim true or false.",
    problem: "A claim is only useful if you can see what stands behind it. TrustLens shows the origin of a claim, the sources that support or contradict it, how those sources were assessed and how the evidence changed over time, and it leaves the conclusion to the reader.",
    contribution: "Personal project: a multilingual web application with a review workflow, database-level security and a public read-only API.",
    features: [
      "Shows where a claim came from, which sources support or contradict it, how sources were assessed and how evidence changed over time",
      "Never labels a claim true or false",
      "Review workflow with researcher and administrator roles; nobody can approve their own submission",
      "Row Level Security in Supabase",
      "22 interface languages, four of them right-to-left",
      "Light and dark themes",
      "Installable app with an offline page",
      "Read-only public API described with OpenAPI",
      "Tested with Vitest, database security tests and Playwright end-to-end tests; automated translation and WCAG AA contrast checks run in CI",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "next-intl", "Supabase", "Zod", "Vitest", "Playwright"],
    repository: "https://github.com/mahsanasiry/trustlens",
    demo: "https://trustlens-jw9v.onrender.com",
    coldStart: true,
  },
  {
    slug: "relaydesk",
    name: "RelayDesk",
    kind: "Team request management",
    summary: "Request tracking for small asynchronous teams that makes it visible why work is stuck.",
    problem: "In asynchronous teams a task can sit as “blocked” with nobody knowing what it is waiting for. RelayDesk requires a reason whenever a request is marked Blocked.",
    contribution: "Personal project: a web application for structured team-request workflows and asynchronous collaboration.",
    features: [
      "Five request statuses, with a required reason for Blocked",
      "Dashboard with overdue, waiting and assigned-to-me counts",
      "Search, filters, sorting, pagination and bulk actions, with filter state kept in the URL",
      "Comments, activity timeline and related requests",
      "Reports on current blockers and how long blockers lasted",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "TanStack Query", "React Hook Form", "Zod", "Vitest", "Playwright"],
    repository: "https://github.com/mahsanasiry/relaydesk",
    demo: "https://relaydesk.mahsanasiry0.workers.dev/demo",
    demoNote: "The sample workspace opens without an account.",
  },
  {
    slug: "sourceledger",
    name: "SourceLedger",
    kind: "Evidence and source management",
    summary: "A research workspace for recording claims, tracing their sources and following how evidence changes.",
    problem: "When notes and links are scattered, it is hard to see which source supports or contradicts a claim, or why a judgement changed.",
    contribution: "Personal project: an application for organising claims, supporting evidence and source relationships so users can review and trace information.",
    features: [
      "Claims linked to sources that support, contradict or give context",
      "Evidence board and interactive evidence graph",
      "Review status for each source, with a reason required for changes",
      "Audit history written by database triggers",
      "JSON and CSV export",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "TanStack Query", "React Hook Form", "Zod", "React Flow", "Vitest", "Playwright"],
    repository: "https://github.com/mahsanasiry/sourceledger",
    demo: "https://sourceledger.mahsanasiry0.workers.dev/",
    demoNote: "The repository README lists a shared demo account.",
  },
  {
    slug: "skillswap",
    name: "SkillSwap",
    kind: "Peer-to-peer skill exchange",
    summary: "A React interface that helps people discover potential learning partners. It uses a mock REST API and has no production backend or real authentication.",
    problem: "People who want to learn from each other need a way to find someone whose skills match what they are looking for.",
    contribution: "Personal project: the platform interface, with interactive views and skill-exchange workflows.",
    features: ["Discovery of potential learning partners", "Interactive views", "User-facing skill-exchange workflows"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "TanStack Query", "React Hook Form", "Zod", "Mock Service Worker (MSW)", "Vitest", "React Testing Library", "axe-core", "GitHub Actions"],
    repository: "https://github.com/mahsanasiry/skillswap",
    demo: "https://mahsanasiry.github.io/skillswap/",
  },
  {
    slug: "jobtrail",
    name: "JobTrail",
    kind: "Job application tracker",
    summary: "An application for organising job-search activity and following its progress.",
    problem: "A job search spreads across many applications, and it is easy to lose track of where each one stands.",
    contribution: "Personal project, built with Next.js, TypeScript and Tailwind CSS.",
    features: ["Application statuses", "Search and filtering", "Progress tracking", "Data export"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    repository: "https://github.com/mahsanasiry/jobtrail",
    demo: "https://mahsanasiry.github.io/jobtrail/",
  },
  {
    slug: "studybridge",
    name: "StudyBridge",
    kind: "Accessible reading support",
    summary: "A reading-support tool that breaks text into sentences and helps you read it one sentence at a time, with read-aloud, key ideas and knowledge checks.",
    problem: "Long blocks of text are hard to read in one go. StudyBridge splits text into sentences so you can focus on one at a time, and lets you adjust how the text looks and sounds.",
    contribution: "Personal project: an accessible reading-support tool that processes text locally in the browser.",
    features: [
      "Breaks text into sentences",
      "One-sentence focus reading with Previous and Next",
      "Read aloud with the Web Speech API",
      "Rule-based key ideas (not AI-generated)",
      "Built-in glossary",
      "Fill-in-the-blank knowledge checks",
      "Adjustable text size and line spacing, and a high-contrast mode",
      "Text is processed locally in the browser",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    repository: "https://github.com/mahsanasiry/studybridge",
    demo: "https://studybridge-w4qn.onrender.com",
    coldStart: true,
  },
];
