import type {
  NavLink,
  SocialLink,
  SkillGroup,
  ExperienceItem,
  ProjectItem,
  EducationItem,
  CertificationItem,
  AchievementItem,
  ServiceItem,
  TechStackItem,
} from "@/types";

export const SITE = {
  name: "Laiba Yousaf",
  role: "Frontend Developer",
  tagline: "React Developer crafting fast, scalable, user-focused web experiences",
  email: "laibayousaf48@gmail.com",
  phone: "+92 307 4183762",
  location: "Samanabad, Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/laiba-yousaf-3a2870240/",
  github: "https://github.com/",
  resume: "/resume.pdf",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Email", href: `mailto:${SITE.email}`, icon: "mail" },
  { label: "LinkedIn", href: SITE.linkedin, icon: "linkedin" },
  { label: "GitHub", href: SITE.github, icon: "github" },
  { label: "Phone", href: `tel:${SITE.phone.replace(/\s/g, "")}`, icon: "phone" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    icon: "brand-react",
    items: [
      { name: "React.js", level: 95 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "HTML5 & CSS3", level: 94 },
    ],
  },
  {
    category: "Frameworks",
    icon: "layout-grid",
    items: [
      { name: "Next.js", level: 88 },
      { name: "Vue 3 / Vuex / Vuetify", level: 70 },
    ],
  },
  {
    category: "Styling",
    icon: "palette",
    items: [
      { name: "Tailwind CSS", level: 92 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    category: "State Management",
    icon: "topology-star-3",
    items: [
      { name: "Redux / RTK Query", level: 87 },
      { name: "React State & Props", level: 95 },
    ],
  },
  {
    category: "APIs & Data",
    icon: "api",
    items: [
      { name: "RESTful API Integration", level: 92 },
      { name: "Axios / Fetch API", level: 90 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    category: "Tools & Version Control",
    icon: "tools",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Chrome DevTools", level: 88 },
    ],
  },
  {
    category: "Collaboration & Deployment",
    icon: "users",
    items: [
      { name: "Jira / Agile", level: 85 },
      { name: "Vercel Deployment", level: 82 },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "React Developer",
    company: "Compilex Technologies",
    location: "Pakistan",
    start: "Jun 2025",
    end: "Present",
    current: true,
    points: [
      "Developing and maintaining scalable, reusable, and responsive UI components using React.js.",
      "Implementing modern React features including hooks, functional components, and state management.",
      "Integrating RESTful APIs to ensure seamless data flow between frontend and backend systems.",
      "Collaborating closely with designers, backend developers, and QA teams to deliver high-quality features.",
      "Debugging UI issues, improving performance, and ensuring cross-browser compatibility.",
    ],
    tech: ["React.js", "Hooks", "REST APIs", "Git"],
  },
  {
    role: "Frontend Developer (Next.js)",
    company: "Project Based",
    location: "USA",
    start: "Dec 2024",
    end: "Feb 2025",
    points: [
      "Contributed to frontend development using Next.js and managed state with Redux.",
      "Developed and styled responsive, user-friendly web pages and modern React components.",
    ],
    tech: ["Next.js", "Redux", "Responsive Design"],
  },
  {
    role: "React Developer",
    company: "One Call",
    location: "Pakistan",
    start: "Apr 2024",
    end: "Aug 2024",
    points: [
      "Creating and managing efficient, reusable, and adaptable UI components in React.js.",
      "Utilizing modern React techniques such as hooks, functional components, and state handling.",
      "Working with REST APIs to maintain smooth communication between frontend and backend systems.",
    ],
    tech: ["React.js", "REST APIs", "State Handling"],
  },
  {
    role: "Web Developer Trainee",
    company: "Developer Studio",
    location: "Pakistan",
    start: "Oct 2023",
    end: "Jan 2024",
    points: [
      "Gained hands-on experience working with Vue 3, Vuex, and Vuetify.",
      "Integrated Axios for handling asynchronous HTTP requests and backend communication.",
      "Assisted in developing interactive UI components and improving application responsiveness.",
    ],
    tech: ["Vue 3", "Vuex", "Vuetify", "Axios"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Jojo OS — Employee Management Portal",
    description:
      "A full-featured employee portal enabling tracking of attendance, tasks, break hours, total working time, leave requests, projects, and reports.",
    features: [
      "Attendance & break-hour tracking dashboard",
      "Leave request workflow with approvals",
      "Project and task tracking per employee",
      "Automated reporting views",
    ],
    challenge:
      "Synchronizing real-time attendance and working-hour calculations across multiple concurrent user sessions while keeping the UI responsive.",
    outcome:
      "Reduced manual HR tracking overhead and gave employees a single source of truth for attendance, leave, and productivity.",
    tech: ["Next.js", "Redux", "REST APIs", "TanStack Query", "React Query"],
    gradient: ["#6366f1", "#22d3ee"],
    link: "https://jojoos.com/",
  },
  {
    title: "HelpDesk Portal — Asset Management System",
    description:
      "An asset management system featuring dynamic employee and admin dashboards with role-based access and permission management.",
    features: [
      "Role-based access control (admin / employee)",
      "Dynamic asset assignment dashboards",
      "Permission management interface",
      "Ticketing and support workflows",
    ],
    challenge:
      "Designing a flexible permission system that adapts the UI dynamically based on user role without duplicating components.",
    outcome:
      "Streamlined asset tracking and support requests, improving IT response times and accountability.",
    tech: ["React.js", "RTK Query", "MongoDB", "REST APIs"],
    gradient: ["#8b5cf6", "#ec4899"],
    link: "https://helpdesk.compilex.it.com/",
  },
  {
    title: "Washnow247",
    description:
      " A single-page marketing site for a WhatsApp-based laundry pickup/delivery service in Dubai.",
    features: [
      "WhatsApp-first booking",
      "Service catalog (Wash & Fold, Dry Clean, Iron, etc.)",
      "Flat-rate pricing (70 AED/bag)",
      "Responsive cross-device viewing experience",
    ],
    challenge:
      "Building a WhatsApp-driven conversion funnel instead of a cart/checkout",
    outcome:
      " A fast, trust-focused landing page turning visitors into WhatsApp leads via clear pricing and speed/hygiene messaging.",
    tech: ["Next.js", "REST APIs", "JavaScript", "Tailwind CSS"],
    gradient: ["#22d3ee", "#6366f1"],
    link: "https://washnow247.vercel.app/",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor's in Business and Information Technology",
    school: "University of the Punjab (PU), Lahore",
    start: "2019",
    end: "2023",
    detail: "CGPA: 3.45",
  },
  {
    degree: "FSc Pre-Medical",
    school: "Govt College Samanabad",
    start: "2016",
    end: "2018",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Time and Stress Management" },
  { title: "Professional Etiquettes" },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Reusable Component Systems",
    description:
      "Built reusable and scalable React components, reducing development time for new features across projects.",
    icon: "puzzle",
  },
  {
    title: "API Integration at Scale",
    description:
      "Successfully integrated RESTful APIs, ensuring smooth data flow and reliable communication between teams.",
    icon: "plug-connected",
  },
  {
    title: "Critical Bug Resolution",
    description:
      "Identified and resolved critical UI bugs in collaboration with QA and backend teams, improving application stability.",
    icon: "bug",
  },
  {
    title: "Code Quality Advocate",
    description:
      "Actively participated in code reviews and followed best practices, contributing to cleaner, more maintainable codebases.",
    icon: "code",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Custom React Development",
    description:
      "Building scalable, reusable, and maintainable UI components and features using modern React.js and hooks.",
    icon: "brand-react",
  },
  {
    title: "Next.js Applications",
    description:
      "Developing fast, SEO-friendly, full-stack web applications with the Next.js App Router.",
    icon: "brand-nextjs",
  },
  {
    title: "API Integration",
    description:
      "Connecting frontend applications to RESTful APIs with Axios / Fetch, ensuring reliable, smooth data flow.",
    icon: "api-app",
  },
  {
    title: "Responsive UI/UX Implementation",
    description:
      "Translating designs into pixel-perfect, responsive interfaces with Tailwind CSS and Bootstrap.",
    icon: "device-desktop",
  },
  {
    title: "State Management Architecture",
    description:
      "Structuring predictable application state using Redux, RTK Query, and React Context.",
    icon: "topology-star-3",
  },
  {
    title: "Performance & Bug Fixing",
    description:
      "Debugging UI issues, improving performance, and ensuring smooth cross-browser compatibility.",
    icon: "activity",
  },
];

export const TECH_STACK: TechStackItem[] = [
  { name: "React.js", icon: "brand-react", color: "#61dafb" },
  { name: "Next.js", icon: "brand-nextjs", color: "#ffffff" },
  { name: "TypeScript", icon: "brand-typescript", color: "#3178c6" },
  { name: "JavaScript", icon: "brand-javascript", color: "#f7df1e" },
  { name: "Redux", icon: "brand-redux", color: "#764abc" },
  { name: "Tailwind CSS", icon: "brand-tailwind", color: "#38bdf8" },
  { name: "Bootstrap", icon: "brand-bootstrap", color: "#7952b3" },
  { name: "MongoDB", icon: "brand-mongodb", color: "#47a248" },
  { name: "Git", icon: "brand-git", color: "#f05032" },
  { name: "GitHub", icon: "brand-github", color: "#ffffff" },
  { name: "Vue.js", icon: "brand-vue", color: "#42b883" },
  { name: "Vercel", icon: "brand-vercel", color: "#ffffff" },
];

export const BIO = {
  summary:
    "React Developer with hands-on experience delivering user-focused, scalable web applications. Skilled in React.js, modern JavaScript, and responsive UI development, with proven experience integrating APIs and collaborating in agile teams. Committed to clean code, performance optimization, and continuous learning.",
  journey: [
    "My journey started in Vue 3 — building interactive components and learning how to talk to APIs cleanly with Axios. That foundation in reactive UI thinking made the move into React.js feel natural.",
    "At One Call and later on a US-based Next.js project, I sharpened my craft: reusable component architecture, Redux for predictable state, and REST API integrations that just work.",
    "Today, as a React Developer at Compilex Technologies, I build and maintain scalable, responsive UI components — collaborating closely with designers, backend engineers, and QA to ship features that feel as good as they look.",
  ],
  strengths: [
    "Component-based architecture that scales",
    "Clean, maintainable, and reusable code",
    "Cross-team collaboration with designers & backend",
    "Performance-first mindset & cross-browser polish",
  ],
};
