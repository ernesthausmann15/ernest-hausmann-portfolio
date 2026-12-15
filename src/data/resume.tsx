import { Icons } from "@/components/icons";
import {
  Activity,
  BookOpenText,
  Bot,
  BrainCircuit,
  Clapperboard,
  Droplets,
  FileText,
  FolderKanban,
  HomeIcon,
  KeyRound,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import {
  SiAnthropic,
  SiMake,
  SiPypi,
  SiZapier,
  SiCloudflare,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiRender,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export type IconComponent = React.ComponentType<{ className?: string }>;

export type ProjectLink = {
  type: string;
  href: string;
  icon: React.ReactNode;
};

export type Project = {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  label: string;
  description: string;
  impact: string;
  resumeLine?: string;
  technologies: readonly string[];
  links: readonly ProjectLink[];
  cover: {
    from: string;
    to: string;
    accent: string;
    domain: string;
    logo?: string;
    icon?: IconComponent;
  };
};

const linkIcon = "size-3";

export const DATA = {
  name: "Ernest Hausmann",
  initials: "EH",
  url: "https://ernesthausmann.dev",
  location: "Columbus, Nebraska",
  locationLink: "https://www.google.com/maps/place/Columbus,+NE",
  role: "AI Integrations & Automation · Founder of Vrymdor",
  description:
    "I connect the tools a business already runs to AI and automate the work in between, with n8n, Make, Zapier and APIs, and I keep customer data safe when AI reads it.",
  summary:
    "I build AI integrations and automations, and I'm the founder of [Vrymdor](https://vrymdor.com). I connect the tools a business already runs (email, CRMs, forms, tickets) to AI models, automate the steps in between, and make sure private data never reaches a model it should not.\n\nAs Vrymdor's only builder, I launched the Vrymdor AI Node, a service that removes personal data and secret keys before an AI model reads them, and built every way to reach it: an n8n community node on npm, apps for Make and Zapier with OAuth 2.0, and an MCP server for Claude and VS Code on PyPI and the official MCP Registry. I took each one through the platform's own review, fixing all 14 items of Make's review, and tested every release. I work with AI coding agents (Claude Code), and I own the design, the testing, the troubleshooting and the result.\n\nI also completed the FES Institute frontend bootcamp (React, Next.js and TypeScript), an IT systems and infrastructure internship at Loup Power District (June to November 2026), and I'm finishing a Certificate in Cybersecurity (expected May 2027). I was a team captain on a national championship football team, and I bring the same habits to every project: clear communication, ownership and steady execution.",
  avatarUrl: "/logos/vrymdor.png",
  resumeUrl: "/resume/",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderKanban, label: "Projects" },
    { href: "/resume/", icon: FileText, label: "Resume" },
  ],
  contact: {
    email: "ernesthausmann15@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ernesthausmann15",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ernest-hausmann-a4755a387/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Vrymdor: {
        name: "Vrymdor",
        url: "https://vrymdor.com",
        icon: ShieldCheck,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:ernesthausmann15@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  founder: {
    company: "Vrymdor",
    legalName: "Vrymnox Systems LLC",
    href: "https://vrymdor.com",
    logoUrl: "/logos/vrymdor.png",
    tagline:
      "A privacy layer for AI automations: personal data and secret keys removed before any AI model reads them.",
    status: "Publicly launched in November 2026",
    highlights: [
      {
        icon: BrainCircuit,
        title: "AI Node",
        text: "Hides emails, phone numbers, card numbers, US Social Security numbers and secret keys before an AI model reads the text, and records every run.",
      },
      {
        icon: Workflow,
        title: "Integrations",
        text: "Built for the tools teams already automate with: an n8n community node, apps for Make and Zapier, an MCP server for Claude and VS Code, and plain HTTP.",
      },
      {
        icon: KeyRound,
        title: "Self-serve plans",
        text: "A free Community plan with no card, and paid plans that start with a 14 day trial, all started and changed online.",
      },
      {
        icon: Network,
        title: "Open source",
        text: "A published n8n community node on npm and an MCP server on PyPI and the official MCP Registry, so the AI Node works inside n8n, Claude and VS Code.",
      },
    ],
    links: [
      { type: "Website", href: "https://vrymdor.com", icon: <Icons.globe className={linkIcon} /> },
      {
        type: "Docs",
        href: "https://docs.vrymdor.com/ai-node.html",
        icon: <BookOpenText className={linkIcon} />,
      },
      { type: "Status", href: "https://status.vrymdor.com", icon: <Activity className={linkIcon} /> },
      {
        type: "npm",
        href: "https://www.npmjs.com/package/n8n-nodes-vrymdor",
        icon: <SiNpm className={linkIcon} />,
      },
    ],
  },

  work: [
    {
      company: "Vrymdor (Vrymnox Systems LLC)",
      href: "https://vrymdor.com",
      location: "Nebraska",
      title: "Founder, AI Integrations & Automation",
      // The printed resume's shorter list (one page); the site shows every bullet.
      resumeBullets: [
        "Built and shipped Vrymdor's integrations: an n8n community node on npm, Make and Zapier apps with OAuth 2.0, and an MCP server for Claude and VS Code on PyPI and the official MCP Registry.",
        "Took each integration through the platform's own review: relaunched the n8n node after its first rejection and resolved all 14 items of Make's review.",
        "Launched the Vrymdor AI Node, a privacy service that removes personal data and secret keys before an AI model reads them, with REST APIs, short lived tokens, policy checks and an audit record of every run (Python, PostgreSQL, Docker).",
        "Ran Vrymdor as the only builder, owning product, integrations and release, using AI coding agents (Claude Code) held to my own specs, reviews and automated tests.",
        "Tested every integration and added a regression test for every bug found, such as an n8n crash on older versions and a Make request body sent as a quoted string; built self-serve sign-up and billing with Stripe.",
      ],
      logoUrl: "/logos/vrymdor.png",
      start: "Oct 2026",
      end: "Present",
      bullets: [
        "Built and shipped Vrymdor's integrations: an n8n community node on npm, Make and Zapier apps with OAuth 2.0, and an MCP server for Claude and VS Code on PyPI and the official MCP Registry.",
        "Took each integration through the platform's own review: relaunched the n8n node after its first rejection and resolved all 14 items of Make's review.",
        "Launched the Vrymdor AI Node, a privacy service that removes personal data and secret keys before an AI model reads them, with REST APIs, short lived tokens, policy checks and an audit record of every run (Python, PostgreSQL, Docker).",
        "Ran Vrymdor as the only builder, owning product, integrations and release, using AI coding agents (Claude Code) held to my own specs, reviews and automated tests.",
        "Tested every integration and added a regression test for every bug found, such as an n8n crash on older versions and a Make request body sent as a quoted string.",
        "Built self-serve sign-up and billing with Stripe, and a one-button release pipeline that tracks every step live and rolls back a failed release by itself.",
      ],
    },
    {
      company: "Loup Power District",
      href: "https://loup.com",
      location: "Columbus, NE",
      title: "IT Systems & Infrastructure Intern",
      logoUrl: "/logos/loup.png",
      start: "Jun 2026",
      end: "Nov 2026",
      bullets: [
        "Improved internal operational interfaces and workstation provisioning workflows to raise usability and system reliability for technical staff.",
        "Collaborated on security gateway configuration (SEL-3620/3622) and systems architecture documentation to support clearer technical handoffs.",
      ],
    },
  ],

  education: [
    {
      school: "FES Institute",
      href: "https://www.frontendsimplified.com",
      degree: "Frontend Development Bootcamp, Graduate",
      logoUrl: "/logos/fes.png",
      start: "",
      end: "Sep 2026",
      detail:
        "Intensive frontend engineering coursework and a practical virtual internship: HTML, CSS, JavaScript, TypeScript, React, Next.js, Redux and Node.js.",
    },
    {
      school: "Central Community College",
      href: "https://www.cccneb.edu",
      degree: "Certificate in Cybersecurity, in progress",
      logoUrl: "/logos/cccneb.png",
      start: "",
      end: "Expected May 2027",
      detail:
        "Coursework in Python programming, Linux server administration and network security architecture.",
    },
    {
      school: "University of Michigan",
      href: "https://umich.edu",
      degree: "Undergraduate Studies",
      logoUrl: "/logos/umich.png",
      start: "Jan 2023",
      end: "Jan 2026",
      detail: "",
    },
    {
      school: "University of Nebraska-Lincoln",
      href: "https://www.unl.edu",
      degree: "Undergraduate Coursework",
      logoUrl: "/logos/unl.png",
      start: "Jan 2022",
      end: "Jan 2023",
      detail: "",
    },
  ],

  skills: [
    {
      category: "Automation & Integrations",
      items: [
        { name: "n8n (Workflows and Custom Nodes)", icon: Workflow },
        { name: "Make (Custom Apps)", icon: SiMake },
        { name: "Zapier (Platform CLI Apps)", icon: SiZapier },
        { name: "REST APIs and Webhooks", icon: Network },
        { name: "OAuth 2.0", icon: KeyRound },
        { name: "MCP Servers", icon: Network },
        { name: "Integration Testing", icon: Activity },
      ],
    },
    {
      category: "AI Engineering",
      items: [
        { name: "Claude Code and AI Coding Agents", icon: Bot },
        { name: "Claude API", icon: SiAnthropic },
        { name: "OpenAI API", icon: Icons.openai },
        { name: "Agents and Tool Use", icon: BrainCircuit },
        { name: "AI Privacy and Data Masking", icon: ShieldCheck },
        { name: "AI Evaluation and Regression Tests", icon: Activity },
        { name: "Vision and Multimodal Pipelines", icon: Clapperboard },
      ],
    },
    {
      category: "Cloud, Security & DevOps",
      items: [
        { name: "Linux Administration", icon: SiLinux },
        { name: "Network Security", icon: ShieldCheck },
        { name: "Identity & MFA", icon: KeyRound },
        { name: "Docker", icon: SiDocker },
        { name: "Render", icon: SiRender },
        { name: "Vercel", icon: SiVercel },
        { name: "Cloudflare", icon: SiCloudflare },
        { name: "Automated Testing (pytest, Node test runner)", icon: Activity },
        { name: "Git", icon: SiGit },
        { name: "CI/CD", icon: SiGithubactions },
      ],
    },
    {
      category: "Languages & Frameworks",
      items: [
        { name: "TypeScript", icon: SiTypescript },
        { name: "JavaScript", icon: SiJavascript },
        { name: "Python", icon: SiPython },
        { name: "SQL", icon: SiPostgresql },
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Express", icon: SiExpress },
        { name: "FastAPI", icon: SiFastapi },
        { name: "Tailwind CSS", icon: SiTailwindcss },
        { name: "Redux", icon: SiRedux },
      ],
    },
    {
      category: "Data & Payments",
      items: [
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "Supabase", icon: SiSupabase },
        { name: "Firebase", icon: SiFirebase },
        { name: "Stripe", icon: SiStripe },
      ],
    },
  ],

  projects: [
    {
      title: "Vrymdor AI Node",
      href: "https://docs.vrymdor.com/ai-node.html",
      dates: "Oct 2026 to Present",
      active: true,
      label: "Vrymdor product",
      description:
        "A privacy filter that sits in front of AI models. It hides emails, phone numbers, card numbers, US Social Security numbers and secret keys (even when they are encoded or disguised) before the model reads the text, and keeps a record of every run.",
      impact:
        "Lets a team send customer messages, invoices and tickets to AI without handing over private data. Works with n8n, Make, Zapier, GitHub Actions, LangChain, MCP clients and plain HTTP.",
      technologies: ["Python", "TypeScript", "PostgreSQL", "Docker", "REST APIs", "pytest", "AI/LLM"],
      links: [
        {
          type: "Docs",
          href: "https://docs.vrymdor.com/ai-node.html",
          icon: <BookOpenText className={linkIcon} />,
        },
      ],
      cover: {
        from: "#0a0f1a",
        to: "#08202a",
        accent: "#22d3ee",
        domain: "docs.vrymdor.com",
        logo: "/logos/vrymdor.png",
      },
    },
    {
      title: "Summarist",
      href: "https://virtual-internship-umber.vercel.app",
      dates: "Sep 2026",
      active: false,
      label: "Virtual internship",
      description:
        "A book-summary app where users read or listen to key ideas, save titles to a personal library and subscribe through Stripe.",
      resumeLine:
        "A book-summary app with Firebase sign-in, a personal library in Firestore and Stripe subscriptions, built in the FES Institute virtual internship.",
      impact: "Covers sign-in, a saved library and a working subscription checkout from start to finish.",
      technologies: ["Next.js", "TypeScript", "Redux Toolkit", "Firebase", "Stripe", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://virtual-internship-umber.vercel.app",
          icon: <Icons.globe className={linkIcon} />,
        },
        {
          type: "Source",
          href: "https://github.com/ernesthausmann15/Summarist",
          icon: <Icons.github className={linkIcon} />,
        },
      ],
      cover: {
        from: "#04121f",
        to: "#032b44",
        accent: "#2bd97c",
        domain: "vercel.app",
        icon: BookOpenText,
      },
    },
    {
      title: "Skinstric",
      href: "https://skinstric-internship-nu-nine.vercel.app",
      dates: "Sep 2026",
      active: false,
      label: "Virtual internship",
      description:
        "Built the frontend for an AI skincare onboarding platform, with a guided setup, a camera and photo-capture step, and a results screen that ranks age, sex and race estimates.",
      resumeLine:
        "The frontend for an AI skincare onboarding app: a guided setup, camera capture and ranked results from an AI service, built in the FES Institute virtual internship.",
      impact: "Turns raw AI responses into clear, ranked lists that stay readable on any phone.",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://skinstric-internship-nu-nine.vercel.app",
          icon: <Icons.globe className={linkIcon} />,
        },
        {
          type: "Source",
          href: "https://github.com/ernesthausmann15/Skinstric-Internship",
          icon: <Icons.github className={linkIcon} />,
        },
      ],
      cover: {
        from: "#121212",
        to: "#2b2b2b",
        accent: "#e5e5e5",
        domain: "vercel.app",
        icon: Activity,
      },
    },
  ] satisfies Project[],

  leadership: [
    {
      title: "Team Captain & National Champion",
      organization: "University of Michigan Football",
      location: "Ann Arbor, MI",
      dates: "Jan 2023 to Jan 2025",
      logoUrl: "/logos/umich.png",
      description:
        "Selected by teammates as team captain, with a focus on communication, accountability and daily preparation. Contributed to a 15-0 season that ended in an NCAA Division I Football National Championship.",
    },
  ],
} as const;
