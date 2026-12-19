/**
 * Single source of truth for site content.
 * Edit names, links, projects, services and testimonials here —
 * every page (home, work, about, resume, footer, sitemap) reads from this file.
 *
 * NOTE: Projects below are real (added Dec 2026 — live/code links and harder
 * outcome metrics still to add when ready). Testimonials remain SAMPLE
 * placeholders — replace with real quotes (with permission) before launch.
 */

export const site = {
  name: "Fortunate T Mahlobo",
  initials: "FM",
  title: "AI Developer & Creator",
  email: "fmahlobo91@gmail.com",
  phoneDisplay: "071 170 2239",
  whatsappUrl:
    "https://wa.me/27711702239?text=Hi%20Fortunate%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20chat.",
  location: "Johannesburg, ZA",
  remote: "Remote worldwide",
  availability: "Open to work",
  // Set NEXT_PUBLIC_SITE_URL in production (e.g. your Vercel / custom domain URL).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Fortunate T Mahlobo is an AI developer & creator in Johannesburg (remote worldwide) building practical AI systems — privately-run LLMs, fine-tuning and integrations, data analytics, and web/desktop products.",
  heroLine: "builds practical intelligent systems.",
  heroSub:
    "I'm Fortunate T Mahlobo — an AI developer & creator in Johannesburg, working remotely worldwide. I help teams and clients deploy private LLMs, integrate AI into products, and turn data into clear, useful tools — on the web, on the desktop, and locally.",
  responseNote: "Replies within 1–2 business days.",
  // Real profile URLs; empty strings hide the link automatically.
  socials: {
    github: "https://github.com/fmahlobo",
    linkedin: "https://www.linkedin.com/in/fortunate-mahlobo-877a27214/",
    x: "https://x.com/fortunatemahlo2",
  } as Record<"github" | "linkedin" | "x", string>,
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  outcome: string;
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "football-analytics",
    title: "Football Analytics",
    category: "Web app / Data analytics",
    year: "2026",
    summary:
      "A web app for exploring football data — turning match stats and trends into clear, decision-ready views.",
    outcome: "Built to make complex football data readable at a glance.",
    stack: ["Next.js", "TypeScript", "Data Visualization"],
    liveUrl: "https://football-predictions-azure.vercel.app/",
  },
  {
    slug: "llm-fine-tuning",
    title: "LLM Fine Tuning",
    category: "AI / ML tooling",
    year: "2026",
    summary:
      "Fine-tuning workflow for adapting large language models to specific tasks — dataset preparation, training runs and evaluation.",
    outcome: "Adapts open models to domain tasks with a repeatable, evaluable process.",
    stack: ["Python", "LLM Fine-Tuning", "Model Evaluation"],
  },
  {
    slug: "api-integration",
    title: "API Integration",
    category: "Backend & integrations",
    year: "2026",
    summary:
      "Server-side integrations connecting products to third-party APIs — validation, error handling and clean data shaping.",
    outcome: "Reliable third-party data flows with proper validation and error handling.",
    stack: ["REST APIs", "Node.js", "JavaScript"],
  },
  {
    slug: "llm-computer-automation",
    title: "LLM-Based Computer Automation System",
    category: "AI agent / Computer vision",
    year: "2026",
    summary:
      "An AI system that perceives screen content with computer vision, plans actions from natural-language instructions with an LLM, and operates the mouse and keyboard to complete multi-step tasks autonomously.",
    outcome: "Natural-language instructions turned into reliable multi-step computer actions.",
    stack: ["OpenAI", "Hugging Face", "Computer Vision"],
  },
  {
    slug: "arduino-infrared-alarm",
    title: "Arduino-Based Infrared Alarm",
    category: "Hardware / Embedded Systems",
    year: "2026",
    summary:
      "Infrared sensors continuously monitor for motion; on detection the system sounds an alarm, saves surveillance video and sends an SMS alert via a GSM module.",
    outcome: "Hands-on embedded build: sensing, alerting and dependable triggering in real conditions.",
    stack: ["Arduino Uno", "C/C++", "Infrared Sensors", "GSM"],
  },
];

export const services = [
  {
    title: "AI & Automation",
    teaser: "Private LLMs, fine-tuning and practical automations for real products.",
    description:
      "LLM fine-tuning, API integrations and workflow automation that remove repetitive work and unlock new product features.",
    points: ["LLM fine-tuning & prompt engineering", "API integrations", "Workflow automation"],
  },
  {
    title: "Desktop & Web Development",
    teaser: "Polished desktop and web applications, built to be maintained.",
    description:
      "Desktop and web software built with modern stacks — from polished interfaces to complete applications.",
    points: ["Web applications", "Desktop applications", "APIs & integrations"],
  },
  {
    title: "Data Analytics",
    teaser: "Clear dashboards and analysis that turn raw data into decisions.",
    description:
      "Dashboards and analysis that turn raw data into clear decisions — the same thinking behind the football analytics work.",
    points: ["Data dashboards", "Reporting & visualisation", "Performance insights"],
  },
];

export const skillGroups = [
  {
    label: "AI & Machine Learning",
    items: [
      "Large Language Models (LLMs)",
      "Generative AI",
      "Prompt Engineering",
      "Machine Learning fundamentals",
      "AI model integration",
      "AI-assisted development",
      "Natural Language Processing (NLP)",
      "Computer Vision fundamentals",
      "Retrieval-Augmented Generation (RAG)",
      "Model Inference",
      "Open-source AI ecosystems",
    ],
  },
  {
    label: "Intelligent Agents & Automation",
    items: [
      "AI Agent Development",
      "Model Context Protocol (MCP)",
      "Workflow Automation",
      "AI Tool Integration",
      "Agent Frameworks",
    ],
  },
  {
    label: "Data Analytics & Modelling",
    items: [
      "Data Cleaning",
      "Data Preprocessing",
      "Statistical Analysis",
      "Data Visualization",
      "Data Interpretation",
      "Predictive Modelling",
      "Classification and Regression",
      "Feature Engineering",
      "Model Evaluation",
      "Time-Series Analysis",
      "Algorithm Development",
      "Python",
      "Pandas",
      "NumPy",
      "SQL fundamentals",
      "Scikit-learn",
      "Jupyter Notebook",
      "Matplotlib",
    ],
  },
  {
    label: "Software & Web Development",
    items: ["Web Development", "Desktop Development", "API Integration"],
  },
  {
    label: "Local AI Systems",
    items: ["Local LLM Deployment", "Private Server Setup", "Arduino & Embedded Systems"],
  },
  {
    label: "Crafts",
    items: ["Git & GitHub", "Accessibility"],
  },
];

// ⚠ SAMPLE TESTIMONIALS — replace with real quotes (with permission) before launch.
export const testimonials = [
  {
    quote:
      "Sample quote — replace with a real client or colleague testimonial describing the problem, the work, and the result.",
    attribution: "Client",
    role: "Business owner",
  },
  {
    quote:
      "Sample quote — replace with a real testimonial about communication, quality and delivery.",
    attribution: "Colleague",
    role: "Team member / manager",
  },
  {
    quote:
      "Sample quote — replace with a real testimonial about reliability and attention to detail.",
    attribution: "Collaborator",
    role: "Project partner",
  },
];

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  description: string;
};

export const experience: ExperienceEntry[] = [
  {
    period: "2025 — Present",
    role: "Web Developer",
    org: "Self-employed (Freelance) — Remote worldwide",
    description:
      "Builds websites, web applications and API integrations for clients, from design to deployment — clean, accessible, fast-loading builds focused on clarity and usability.",
  },
  {
    period: "Mar — Jun 2025",
    role: "Software Engineer Intern (AI)",
    org: "GrowX",
    description:
      "Deployed LLMs for fintech products on private servers; developed LLM features for an e-commerce company and built agentic AI workflows.",
  },
  {
    period: "Aug — Nov 2024",
    role: "BootCamp Assistant",
    org: "WeThinkCode",
    description:
      "Supported prospective students through onboarding and daily tasks; assisted with Python-related questions.",
  },
];

export const principles = [
  {
    title: "Practical over hype",
    text: "Working systems beat impressive demos. I build things that run reliably in the real world — on private servers, in browsers, on small hardware.",
  },
  {
    title: "Private where it matters",
    text: "Local and private deployments keep data and costs under your control. I reach for hosted services only when they genuinely earn it.",
  },
  {
    title: "Clear communication",
    text: "Mentoring Python students taught me to explain plainly, document honestly and keep people in the loop.",
  },
  {
    title: "Measure, then improve",
    text: "Data first: instrument, evaluate, iterate. Whether football analytics or a fine-tuning run — decisions follow evidence, not hunches.",
  },
];
