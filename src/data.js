
// Single source of truth for all portfolio content.
// Edit copy, links and projects here — components only handle presentation.

import project1 from "./Assets/Projects/project1.png";
import aiinterview from "./Assets/Projects/ai-interview.png";
import pennywise from "./Assets/Projects/pennywise.png";
import taskDashboard from "./Assets/Projects/taskDashboard.png";
import foodOrdering from "./Assets/Projects/foodOrdering.png";
import liveChat from "./Assets/Projects/liveChat.png";

import Javascript from "./Assets/TechIcons/Javascript.svg";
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

// ==================================================
// PROFILE
// ==================================================

export const profile = {
  firstName: "Shubhangi",
  lastName: "Bhosale",
  initials: "SB",
  role: "React Developer | Java Full Stack Developer",
  company: "Previously at Arcitech.ai",
  location: "Navi Mumbai, India",
  timezone: "Asia/Kolkata",
  availability: "Immediate Joiner",

  roles: [
    "React applications",
    "Java full-stack development",
    "real-time applications",
    "AI-powered workflows",
  ],

  email: "bhosaleshubhangi333@gmail.com",
  github: "https://github.com/Shubhangi555",
  githubUser: "Shubhangi555",
  linkedin:
    "https://www.linkedin.com/in/shubhangi-bhosale-853144244/",
  site: "https://shubhangibhosale.vercel.app",
};

// ==================================================
// PROFESSIONAL IMPACT
// ==================================================

export const impact = [
  {
    value: "1.9+",
    label: "years of frontend development experience",
  },
  {
    value: "30+",
    label: "REST APIs integrated",
  },
  {
    value: "7+",
    label: "production modules delivered",
  },
  {
    value: "200+",
    label: "production bugs resolved",
  },
];

// ==================================================
// ABOUT
// ==================================================

export const about = {
  body: [
    "Frontend Developer with nearly 2 years of experience building responsive and scalable web applications using React.js, TypeScript and modern frontend technologies. Experienced in REST API integration, state management, performance optimization and real-time application development.",

    "Currently expanding into Java full-stack development with Spring Boot, Spring Data JPA and PostgreSQL, building end-to-end applications while strengthening backend development, database management and software architecture skills.",
  ],

  offClock: [
    {
      k: "Exploring",
      v: "modern technologies and development practices",
    },
    {
      k: "Building",
      v: "full-stack applications and practical projects",
    },
    {
      k: "Learning",
      v: "Java, Spring Boot and software architecture",
    },
  ],

  motto: "Keep learning, keep building, never stop growing.",
};

// ==================================================
// PROFESSIONAL EXPERIENCE
// ==================================================

export const experience = [
  {
    version: "v2.0",
    company: "Arcitech.ai",
    role: "React Developer",
    period: "Nov 2025 — Nov 2026",
    place: "Navi Mumbai",
    current: false,

    summary:
      "Developed and maintained production web applications using React.js, TypeScript, Redux Toolkit and TanStack Query across multiple client projects.",

    modules: [
      "Marketplace",
      "Admin Access / RBAC",
      "Analytics & Charts",
      "OCR / Document Processing",
      "Book a Meeting",
      "Voice Submission",
      "Assignment Management",
    ],

    points: [
      "Delivered 7+ production modules across 3 client projects using React.js and TypeScript.",

      "Integrated 30+ REST APIs using TanStack Query and Redux Toolkit, implementing data fetching, caching, mutations, asynchronous state management and error handling.",

      "Resolved 200+ production bugs across UI, API integration and state management through systematic debugging and root-cause analysis.",

      "Developed interactive dashboards and data visualisations using Recharts and implemented guided product tours using Driver.js.",

      "Implemented Server-Sent Events (SSE) for AI-generated scorecard streaming and WebSocket-based real-time features.",

      "Integrated third-party services including GreytHR, Hubstaff, Google Meet, email and calendar services.",

      "Improved application performance using memoisation, controlled re-renders, code splitting and lazy loading; developed reusable components, custom hooks and shared utilities.",

      "Collaborated with backend developers, designers, QA and product teams in Agile development cycles to deliver and maintain production features.",
    ],

    award:
      "Xcel Silver Club Certificate of Achievement — Arcitech, April 2026",
  },

  {
    version: "v1.0",
    company: "Webtales IT Solutions",
    role: "Frontend Developer Intern",
    period: "Jan 2025 — Jul 2025",
    place: "Navi Mumbai",

    summary:
      "Developed responsive client-facing web interfaces by translating business requirements and design prototypes into functional user experiences.",

    points: [
      "Built responsive interfaces using React.js, TypeScript, Tailwind CSS, HTML5, CSS3 and jQuery.",

      "Converted Figma and Adobe XD designs into pixel-accurate, cross-browser-compatible layouts.",

      "Developed reusable React components to improve UI consistency and maintainability.",

      "Debugged responsiveness and browser-compatibility issues using Chrome DevTools.",

      "Collaborated with designers and developers to implement feedback and deliver interface improvements.",
    ],
  },
];

// ==================================================
// EDUCATION
// ==================================================

export const education = [
  {
    institution: "Jnan Vikas Mandal's Degree College",
    degree: "Bachelor of Science in Information Technology",
    period: "Jul 2020 — Jun 2023",
    grade: "CGPA: 8.8",
  },
];

// ==================================================
// PROJECTS
// ==================================================

// `code` / `live` links are hidden automatically while they are placeholders.
// Projects without an `image` get a generated typographic cover.

export const projects = [
  {
    title: "Employee Management System",
    kind: "Full-stack · Java",

    tags: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "REST APIs",
      "Vercel",
      "Render",
    ],

    summary:
      "A full-stack employee management application built using React and Java Spring Boot, featuring RESTful APIs, database persistence and employee management functionality.",

    highlights: [
      "Developed REST APIs using Java and Spring Boot.",

      "Implemented layered backend architecture using Controller, Service and Repository layers.",

      "Integrated Spring Data JPA and PostgreSQL for database persistence.",

      "Built a responsive frontend using React and TypeScript.",

      "Connected frontend and backend through REST API integration.",

      "Configured frontend and backend deployment using Vercel and Render.",
    ],

    live:
      "https://employee-management-system-frontend-lime.vercel.app",

    code: "#",
  },

  {
    title: "AI Interview Simulator",
    kind: "Product · Concept",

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
      "A voice-first mock interview application that generates AI-powered questions, captures spoken answers, provides rubric-based feedback and creates personalised performance reports.",

    highlights: [
      "Live speech-to-text with audio recording and a real-time microphone level meter.",

      "AI scoring per answer based on relevance, structure, depth and communication.",

      "Interviewer follow-up questions based on previous answers.",

      "Personalised end-of-session report with practice recommendations and score trend charts.",

      "Light and dark themes with accessible, mobile-friendly layouts.",

      "Demo mode with a 95-question role-aware question bank and live Gemini API integration through a secure server proxy.",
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
      "A deployed personal finance application for tracking income and expenses, managing monthly category budgets and analysing financial activity with secure, user-specific data management.",

    highlights: [
      "Developed secure REST APIs with bcrypt password hashing, JWT authentication and rate-limited login.",

      "Implemented per-user data isolation and server-side validation.",

      "Built monthly budgets with live progress tracking and custom categories.",

      "Added search, filters, infinite scrolling and CSV export functionality.",

      "Developed interactive Recharts dashboards for spending trends and expense categories.",

      "Deployed using Vercel, Render and Neon PostgreSQL with versioned database migrations.",
    ],

    live: "https://penny-wise-live.vercel.app/",

    code: "#",
  },

  {
    title: "LiveChat",
    kind: "Full-stack · Realtime",

    tags: [
      "TypeScript",
      "React",
      "WebSockets",
      "JWT",
    ],

    image: liveChat,

    summary:
      "A real-time chat application with JWT authentication, multi-room messaging, live typing indicators and automatic reconnection functionality.",

    highlights: [
      "Implemented WebSocket-based real-time communication.",

      "Developed multi-room messaging functionality.",

      "Added live typing indicators and automatic reconnection logic.",

      "Implemented end-to-end TypeScript.",
    ],

    live: "https://live-chat-app-blue.vercel.app/",

    code: "#",
  },

  {
    title: "CSC Service Portal",
    kind: "Client · Production",

    tags: [
      "React",
      "PHP",
      "MySQL",
      "i18n",
    ],

    image: project1,

    summary:
      "A production Common Service Center portal with English and Marathi language support, light and dark theming, dynamic blog management, service listings and enquiry forms.",

    highlights: [
      "Implemented multilingual interfaces in English and Marathi.",

      "Worked on performance, accessibility and SEO improvements.",

      "Deployed and maintained the application on Hostinger.",
    ],

    live: "https://shreeservz.com",

    code: "#",
  },

  {
    title: "TaskFlow Dashboard",
    kind: "Product · Concept",

    tags: [
      "React",
      "Valtio",
    ],

    image: taskDashboard,

    summary:
      "A task management dashboard inspired by Jira and Zoho, featuring task assignment, status tracking, custom tags and switchable Kanban and List views.",

    highlights: [
      "Implemented drag-and-drop Kanban board functionality.",

      "Used proxy-based state management with Valtio.",

      "Developed customisable dashboard themes.",

      "Created task management and status tracking interfaces.",
    ],

    live: "https://valtiotaskmanagement.vercel.app",

    code: "#",
  },

  {
    title: "FoodKing",
    kind: "Product · Concept",

    tags: [
      "React",
      "Framer Motion",
    ],

    image: foodOrdering,

    summary:
      "A responsive food ordering platform featuring category browsing, cart management, wishlist functionality, tabbed menus, sliders and load-more pagination.",

    highlights: [
      "Implemented scroll-driven animations using Framer Motion.",

      "Developed cart and wishlist state management.",

      "Created mobile-first responsive layouts.",

      "Added category browsing and load-more pagination.",
    ],

    live: "#",

    code: "#",
  },
];

// ==================================================
// TECHNICAL SKILLS
// ==================================================

// `level` drives the semver-style label in the package.json view.
// Items without an `icon` render a monogram tile.

export const stack = [
  // Frontend
  {
    name: "react",
    label: "React.js",
    icon: ReactIcon,
    level: "^18.3.0",
  },
  {
    name: "nextjs",
    label: "Next.js",
    mono: "N",
    level: "14+",
  },
  {
    name: "typescript",
    label: "TypeScript",
    icon: Typescript,
    level: "^5.4.0",
  },
  {
    name: "javascript",
    label: "JavaScript",
    icon: Javascript,
    level: "ES2024",
  },
  {
    name: "html-css",
    label: "HTML5 / CSS3",
    mono: "HC",
    level: "Core",
  },
  {
    name: "tailwindcss",
    label: "Tailwind CSS",
    icon: Tailwind,
    level: "^3.4.0",
  },
  {
    name: "@mui/material",
    label: "Material UI",
    icon: MUI,
    level: "^5.15.0",
  },

  // State Management
  {
    name: "@reduxjs/toolkit",
    label: "Redux Toolkit",
    icon: Redux,
    level: "^2.2.0",
  },
  {
    name: "@tanstack/react-query",
    label: "TanStack Query",
    mono: "RQ",
    level: "^5.0.0",
  },

  // Backend
  {
    name: "java",
    label: "Java",
    mono: "JV",
    level: "Core",
  },
  {
    name: "spring-boot",
    label: "Spring Boot",
    mono: "SB",
    level: "Hands-on",
  },
  {
    name: "spring-data-jpa",
    label: "Spring Data JPA",
    mono: "JPA",
    level: "Hands-on",
  },
  {
    name: "hibernate",
    label: "Hibernate",
    mono: "HB",
    level: "ORM",
  },
  {
    name: "node",
    label: "Node.js / Express.js",
    icon: Node,
    level: "^4.19.0",
  },

  // Database
  {
    name: "postgresql",
    label: "PostgreSQL",
    icon: SQL,
    level: "SQL",
  },
  {
    name: "mysql",
    label: "MySQL",
    mono: "DB",
    level: "SQL",
  },

  // API & Real-time
  {
    name: "realtime",
    label: "REST APIs / SSE / WebSocket",
    mono: "WS",
    level: "Live",
  },
];

// ==================================================
// DEVELOPMENT TOOLS
// ==================================================

export const tools = [
  {
    name: "vscode",
    label: "VS Code",
    icon: VSCode,
  },
  {
    name: "chrome-devtools",
    label: "Chrome DevTools",
    icon: Chrome,
  },
  {
    name: "git",
    label: "Git / GitHub",
    icon: Git,
  },
  {
    name: "postman",
    label: "Postman",
    icon: Postman,
  },
  {
    name: "hoppscotch",
    label: "Hoppscotch",
    mono: "H",
  },
  {
    name: "vercel",
    label: "Vercel",
    mono: "▲",
  },
  {
    name: "render",
    label: "Render",
    mono: "R",
  },
  {
    name: "figma",
    label: "Figma",
    mono: "F",
  },
];

// ==================================================
// LINK VALIDATION
// ==================================================

export const isRealLink = (url) =>
  Boolean(url) &&
  url !== "#" &&
  !/YOUR_USERNAME|your-demo-link/i.test(url);
