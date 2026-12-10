// Single source of truth for all portfolio content.
// Edit copy, links and projects here — components only handle presentation.

import project1 from "./Assets/Projects/project1.png";
import aiinterview from "./Assets/Projects/ai-interview.png";
import pennywise from "./Assets/Projects/pennywise.png";
import taskDashboard from "./Assets/Projects/taskDashboard.png";
import foodOrdering from "./Assets/Projects/foodOrdering.png";
import liveChat from "./Assets/Projects/liveChat.png";

import Javascript from "./Assets/TechIcons/Javascript.svg";
import Java from "./Assets/TechIcons/Java.svg";
import Typescript from "./Assets/TechIcons/Typescript.svg";
import ReactIcon from "./Assets/TechIcons/React.svg";
import Redux from "./Assets/TechIcons/Redux.svg";
import Node from "./Assets/TechIcons/Node.svg";
import Tailwind from "./Assets/TechIcons/Tailwind.svg";
import MUI from "./Assets/TechIcons/MUI.svg";
import SQL from "./Assets/TechIcons/SQL.svg";
import Git from "./Assets/TechIcons/Git.svg";
import Postman from "./Assets/TechIcons/Postman.svg";
import VSCode from "./Assets/TechIcons/vscode.svg";
import Chrome from "./Assets/TechIcons/Google Chrome.svg";

export const profile = {
  firstName: "Shubhangi",
  lastName: "Bhosale",
  initials: "SB",
  role: "React Developer | Java Full Stack Developer",
  company: "Arcitech",
  location: "Navi Mumbai, India",
  timezone: "Asia/Kolkata",
  roles: ["dashboards", "REST APIs", "full-stack apps", "AI workflows"],
  email: "bhosaleshubhangi333@gmail.com",
  github: "https://github.com/Shubhangi555",
  githubUser: "Shubhangi555",
  linkedin: "https://www.linkedin.com/in/shubhangi-bhosale-853144244/",
  site: "https://shubhangibhosale.vercel.app",
};

// Every figure here comes straight from the résumé — keep it that way.
export const impact = [
  { value: "~2", label: "years building production web applications" },
  { value: "30+", label: "REST APIs integrated with TanStack Query & RTK" },
  { value: "7", label: "production modules delivered in Proschool" },
  { value: "200+", label: "bugs resolved across UI, API & state management" },
];

export const about = {
  body: [
    "I'm a frontend developer in Navi Mumbai with nearly 2 years of experience building production web applications with React and TypeScript. I use Redux Toolkit and TanStack Query to handle the hard parts of state — caching, mutations, and keeping the UI honest about what the server knows.",
    "I'm also growing into full stack: I build backends with Java, Spring Boot and PostgreSQL, and care about the parts users never notice — reusable components, controlled re-renders, code-split routes, and code the next developer can read without a map.",
  ],
  offClock: [
    { k: "Exploring", v: "new tech before it's mainstream" },
    { k: "Studying", v: "Java, Spring Boot & backend architecture" },
    { k: "Travelling", v: "and finding new places" },
  ],
  motto: "Keep learning, keep building, never stop growing.",
};

export const experience = [
  {
    version: "v2.0",
    company: "Arcitech.ai",
    role: "React Developer",
    period: "Aug 2025 — Nov 2026",
    place: "Navi Mumbai",
    current: false,
    summary:
      "Contributed to three client projects — Proschool, Ag Brain and BPO Box — developing production features with React.js and TypeScript.",
    modules: [
      "Marketplace",
      "Admin RBAC",
      "Analytics & charts",
      "OCR",
      "Book a meeting",
      "Voice submission",
      "Assignment management",
    ],
    points: [
      "Proschool: developed seven modules — Marketplace, Admin RBAC, Analytics and Charts, OCR, Book a Meeting, Voice Submission and Assignment Management.",
      "Resolved 200+ bugs across UI, API integration and state management, including SSE and WebSocket issues.",
      "Ag Brain & BPO Box: integrated GreytHR and Hubstaff APIs for HR and time-tracking data synchronisation.",
      "Developed an animated BPO Box landing page with Framer Motion and contributed to its AI-powered Scorecard module presenting call analysis and evaluation scores.",
      "Integrated 30+ REST APIs with TanStack Query and Redux Toolkit — data fetching, caching, mutations and error handling; built Google Calendar / Meet scheduling.",
      "Built interactive dashboards with Recharts and product tours with Driver.js.",
      "Improved performance through memoisation, code splitting and lazy loading while building reusable components and custom hooks.",
    ],
    award: "Xcel Silver Club Certificate of Achievement — Arcitech, April 2026",
  },
  {
    version: "v1.0",
    company: "Webtales IT Solutions Pvt. Ltd.",
    role: "Frontend Developer Intern",
    period: "Jan 2025 — Jul 2025",
    place: "Navi Mumbai",
    summary:
      "Turned Figma / Adobe XD designs into pixel-accurate, responsive client interfaces.",
    points: [
      "Built responsive client-facing interfaces with React.js, TypeScript, Tailwind CSS, HTML5, CSS3 and jQuery.",
      "Converted Figma and Adobe XD designs into pixel-accurate, cross-browser-compatible layouts.",
      "Developed reusable React components and resolved responsiveness, layout and browser-compatibility issues using Chrome DevTools.",
    ],
  },
];
// Education lives in the About section's spec list, not here — this list is work history only.

// `code` / `live` links are hidden automatically while they are placeholders.
// Projects without an `image` get a generated typographic cover.
export const projects = [
  {
    title: "Employee Management System",
    kind: "Full-stack",
    tags: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Vercel",
      "Render",
    ],
    summary:
      "A full-stack employee management app with a Spring Boot REST API, PostgreSQL persistence and a React + TypeScript frontend.",
    highlights: [
      "Employee CRUD operations through REST APIs",
      "Pagination, sorting, validation and exception handling with Spring Data JPA",
      "Frontend deployed on Vercel, backend on Render",
    ],
    live: "https://employee-management-system-frontend-lime.vercel.app/", // TODO: add live demo URL
    code: "https://github.com/Shubhangi555/employee-management-system", // TODO: add GitHub URL
  },
  {
    title: "AI Interview Simulator",
    kind: "Full-stack · AI",
    tags: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Gemini API",
      "Web Speech API",
      "Express",
      "Zod",
      "Vercel",
    ],
    image: aiinterview,
    summary:
      "An AI-powered mock interview platform that generates role-specific questions, captures voice answers with the Web Speech API and evaluates responses with the Gemini API.",
    highlights: [
      "Live speech-to-text with audio recording and a real-time mic level meter",
      "AI scoring per answer (relevance, structure, depth, communication) with follow-up questions",
      "Personalised end-of-session report with a practice plan, plus history and a score trend chart",
      "Express.js + TypeScript backend with Zod validation; Gemini called through a secure server proxy",
      "Demo mode with a 95-question, role-aware bank (no API key needed)",
    ],
    live: "https://ai-interview-simulator-live.vercel.app/",
    code: "#",
  },
  {
    title: "Pennywise - Expense Tracker",
    kind: "Full-stack",
    tags: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "JWT",
      "Recharts",
      "Vercel",
      "Render",
    ],
    image: pennywise,
    summary:
      "A deployed personal finance app with JWT authentication and REST APIs backed by PostgreSQL: track income and expenses, set monthly budgets, and visualise spending trends.",
    highlights: [
      "Secure REST API: bcrypt + JWT auth, rate-limited login, per-user data isolation",
      "Budgets with live progress, plus custom categories per user",
      "Search, filters, infinite scroll and CSV export",
      "Interactive Recharts dashboards for spending trends and expense categories",
      "Live on Vercel + Render + Neon Postgres, with versioned DB migrations",
    ],
    live: "https://penny-wise-live.vercel.app/",
    code: "#",
  },
  {
    title: "CSC Service Portal",
    kind: "Client · Production",
    tags: ["React", "PHP", "MySQL", "i18n"],
    image: project1,
    summary:
      "A production Common Service Center portal with English & Marathi support, light/dark theming, dynamic blog management, service listings and enquiry forms.",
    highlights: [
      "Multilingual UI (EN / मराठी)",
      "Performance, accessibility & SEO tuning",
      "Deployed and maintained on Hostinger",
    ],
    live: "https://shreeservz.com",
    code: "#",
  },
  {
    title: "LiveChat",
    kind: "Full-stack · Realtime",
    tags: ["TypeScript", "React", "WebSockets", "JWT"],
    image: liveChat,
    summary:
      "A real-time chat application with JWT auth, multi-room messaging, live typing indicators and auto-reconnect logic.",
    highlights: [
      "WebSocket transport with reconnect",
      "Typing indicators & rooms",
      "End-to-end TypeScript",
    ],
    live: "https://live-chat-app-blue.vercel.app/",
    code: "#",
  },
  {
    title: "TaskFlow Dashboard",
    kind: "Product · Concept",
    tags: ["React", "Valtio"],
    image: taskDashboard,
    summary:
      "A task management dashboard in the spirit of Jira and Zoho — task assignment, status tracking, custom tags and switchable Kanban / List views.",
    highlights: [
      "Drag-and-drop Kanban board",
      "Proxy-based state with Valtio",
      "Customisable dashboard themes",
    ],
    live: "https://valtiotaskmanagement.vercel.app",
    code: "#",
  },
  {
    title: "FoodKing",
    kind: "Product · Concept",
    tags: ["React", "Framer Motion"],
    image: foodOrdering,
    summary:
      "A responsive food ordering platform with category browsing, cart, wishlist, tabbed menus, sliders and load-more pagination.",
    highlights: [
      "Scroll-driven motion with Framer Motion",
      "Cart & wishlist state",
      "Mobile-first responsive layouts",
    ],
    live: "https://your-demo-link.com",
    code: "https://github.com/YOUR_USERNAME/foodiehub",
  },
];

// `level` drives the semver-style label in the package.json view (purely decorative).
// Items without an `icon` render a monogram tile.
export const stack = [
  { name: "react", label: "React.js", icon: ReactIcon, level: "^18.3.0" },
  { name: "typescript", label: "TypeScript", icon: Typescript, level: "^5.4.0" },
  { name: "javascript", label: "JavaScript", icon: Javascript, level: "ES2024" },
  { name: "@reduxjs/toolkit", label: "Redux Toolkit", icon: Redux, level: "^2.2.0" },
  { name: "@tanstack/react-query", label: "TanStack Query", mono: "RQ", level: "^5.0.0" },
  { name: "@mui/material", label: "Material UI", icon: MUI, level: "^5.15.0" },
  { name: "tailwindcss", label: "Tailwind CSS", icon: Tailwind, level: "^3.4.0" },
  { name: "framer-motion", label: "Framer Motion", mono: "FM", level: "^11.0.0" },
  { name: "java", label: "Core Java", mono: "J", level: "17" },
  { name: "spring-boot", label: "Spring Boot / JPA", mono: "SB", level: "^3.2.0" },
  { name: "realtime", label: "SSE / WebSocket", mono: "WS", level: "live" },
  { name: "express", label: "Node / Express", icon: Node, level: "^4.19.0" },
  { name: "pg", label: "PostgreSQL / MySQL", icon: SQL, level: "^8.11.0" },
];

export const tools = [
  { name: "vscode", label: "VS Code", icon: VSCode },
  { name: "chrome-devtools", label: "DevTools", icon: Chrome },
  { name: "git", label: "Git / GitHub", icon: Git },
  { name: "postman", label: "Postman", icon: Postman },
  { name: "hoppscotch", label: "Hoppscotch", mono: "H" },
  { name: "maven", label: "Maven", mono: "M" },
  { name: "vercel", label: "Vercel", mono: "▲" },
  { name: "render", label: "Render", mono: "R" },
];

export const isRealLink = (url) =>
  Boolean(url) && url !== "#" && !/YOUR_USERNAME|your-demo-link/i.test(url);
