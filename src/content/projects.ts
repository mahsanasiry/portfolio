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
};

export const projects: Project[] = [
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
    summary: "A React interface that helps people discover potential learning partners.",
    problem: "People who want to learn from each other need a way to find someone whose skills match what they are looking for.",
    contribution: "Personal project: the platform interface, with interactive views and skill-exchange workflows.",
    features: ["Discovery of potential learning partners", "Interactive views", "User-facing skill-exchange workflows"],
    stack: ["React"],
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
];
