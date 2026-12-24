export const profile = {
  name: "Mahsa Nasiri",
  title: "Junior Front-End Developer",
  location: "Iran",
  availability: "Open to remote junior roles and freelance projects",
  email: "mahsanasiry0@gmail.com",
  github: "https://github.com/mahsanasiry",
  linkedin: "https://www.linkedin.com/in/mahsa-nasiry2009/",
  resume: "/Mahsa_Nasiri_Front-End_Developer_Resume.pdf",
  headline: "I build React and Next.js interfaces that connect to real data.",
  intro:
    "I turn requirements and designs into responsive, reusable components and clear user workflows, and I work with a team through Git, pull requests and code review.",
};

/**
 * Paste the free access key from https://web3forms.com between the quotes.
 * The key is designed to be public. While it is empty, the form opens the visitor's email app instead.
 */
export const web3formsKey = "";

export const freelance = {
  intro: "Besides full-time junior roles, I take on freelance front-end projects. I work remotely and communicate in English.",
  services: [
    { title: "Responsive websites", text: "Landing pages and small business sites built with HTML, CSS, Tailwind CSS and Next.js, from your design or Figma file." },
    { title: "React and Next.js apps", text: "Interfaces built from reusable, typed components with TypeScript, forms and validation." },
    { title: "Connecting to data", text: "REST APIs, Supabase authentication and databases, and data fetching and caching with TanStack Query." },
    { title: "Tests and automation", text: "Unit and end-to-end tests with Vitest and Playwright, plus checks that run on every push with GitHub Actions." },
  ],
  fit: "Best suited to small and medium front-end projects: websites, dashboards, forms and connecting an interface to an existing API. I focus on the front end and use Supabase for simple backends.",
  steps: [
    { title: "Talk", text: "You describe the goal. I ask questions and confirm the scope in writing." },
    { title: "Build", text: "I work in small steps through Git and pull requests, so you can follow every change." },
    { title: "Review", text: "You try a working version early and tell me what to adjust." },
    { title: "Hand over", text: "You receive the code in your own repository, deployed, with short setup notes." },
  ],
  timezone: "Based in Iran (UTC+3:30). I work remotely and communicate in English by email or in your preferred tool.",
};

export const about = [
  "I start from what someone needs to get done on a screen, then build it from small components that can be reused and tested.",
  "My projects connect the interface to application data through REST APIs and Supabase. In a distributed Chingu team I have built pages from Figma designs and shared work through feature branches and pull requests.",
  "I am early in my career and I want to keep getting better as an engineer, especially by working with people who review my code closely.",
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Bootstrap"] },
  { group: "State and data", items: ["Redux Toolkit", "TanStack Query", "REST APIs", "Supabase"] },
  { group: "Forms and validation", items: ["React Hook Form", "Zod"] },
  { group: "Testing and quality", items: ["Vitest", "Playwright", "React Testing Library", "axe-core", "ESLint"] },
  { group: "Tools", items: ["Git", "GitHub", "GitHub Actions", "Netlify", "Figma"] },
];

export const experience = {
  role: "Frontend Developer (Volunteer)",
  organisation: "Chingu Voyage V63, Tier 2, Team 23",
  period: "November 2026 – present",
  context: "A distributed team of three developers building an Event Planner application.",
  volunteerNote: "This is a volunteer team project in the Chingu Voyage program.",
  contributions: [
    "Delivered the View My Events feature, which lets signed-in users view and manage the events they created.",
    "Built reusable event-card components and a responsive events listing page from Figma designs.",
    "Connected the interface to Supabase authentication and event data.",
    "Edit Attendee page (merged).",
    "Pull request #77 merged.",
  ],
  collaboration: "Work through feature branches, pull requests and code review.",
  liveApp: "https://event-planner-app-team23.netlify.app/",
  repository: "https://github.com/chingu-voyages/V63-tier2-team-23",
  pullRequests: "https://github.com/chingu-voyages/V63-tier2-team-23/pulls?q=is%3Apr+author%3Amahsanasiry",
};

export const education = {
  title: "High School Diploma, Mathematics",
  detail: "Expected July 2027",
};

export const certifications = [
  { issuer: "freeCodeCamp, 2026", items: ["Responsive Web Design", "JavaScript (v9)", "Front End Development Libraries (v9)"] },
  { issuer: "HackerRank, 2026", items: ["Frontend Developer (React)", "React (Basic)", "JavaScript (Intermediate)", "REST API (Intermediate)", "CSS (Basic)"] },
];

export const languages = "Persian (native), English (C1, self-reported)";
