import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Shreemauli Raut",
  initials: "SR",
  url: "https://www.mauliciousware.com",
  location: "New York, NY",
  locationLink: "https://www.google.com/maps/search/?api=1&query=New+York%2C+NY",
  description:
    "Software Engineer | Athlete",
  summary:
    "I'm a software engineer based in New York. I build backend systems, AI-powered applications, and the occasional developer tool. At [Fermi Energy](https://www.fermienergy.com/), I built an AI assistant for battery manufacturing. At [Infosys](https://www.infosys.com/), I worked on search across half a million documents. I got my start building backend services at [Wolfx](https://wolfx.io/). I'm also pursuing a master's in computer science at SUNY Binghamton.\n\nOutside of engineering, I'm an international-level jump rope athlete. I make [YouTube videos](https://www.youtube.com/@shreemauliraut4524) about coding and gaming and spend a questionable amount of time tinkering with my home server. When I'm away from the keyboard, you'll probably find me skateboarding with the [Bing Skate Club](https://careertools.binghamton.edu/organizations/binghamton-skate-club/).",
  avatarUrl: "/me.jpg",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://drive.google.com/file/d/1MHc21Bo5_AYmy4m3dnFmdCgYJOPL7Y-T/view?usp=sharing", icon: NotebookIcon, label: "Resume" },
  ],
  contact: {
    email: "shreemauli.raut07@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mauliciousware",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shreemauli-raut/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Shreemauli7",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@shreemauliraut4524",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Fermi Energy",
      href: "https://www.fermienergy.com/",
      badges: [],
      location: "New York, NY",
      title: "Software Engineer",
      logoUrl: "/FermiLogo.jpeg",
      start: "May 2025",
      end: "Dec 2026",
      highlights: [
        "Integrated an AI assistant into the Battery Intelligence Platform so teams could ask questions about manufacturing and supply chain data in plain English.",
        "Built a retrieval-augmented generation (RAG) pipeline with LangChain, vector embeddings, and semantic search. Local inference kept sensitive data on-site.",
        "Moved batch ingestion to an event-driven Apache Kafka pipeline, cutting ingestion latency by 15%.",
        "Cached battery metrics and supply chain data in Redis, reducing dashboard load times by 20%.",
      ],
    },
    {
      company: "Infosys",
      badges: [],
      href: "https://infosys.com",
      location: "Bengaluru, India",
      title: "Software Development Engineer",
      logoUrl: "/infosys_logo.jpeg",
      start: "Oct 2021",
      end: "Jun 2024",
      highlights: [
        "Built Smart Content Navigator with React.js and Node.js for a Big Four client, achieving 99% SLA compliance.",
        "Cut p95 search latency by 60% across 500,000+ documents with Elasticsearch, as measured in JMeter load tests.",
        "Reduced average PostgreSQL query latency by 20% by analyzing execution plans and adding composite indexes.",
        "Supported 2,000+ concurrent users in load tests with horizontal autoscaling on Amazon EKS and an Application Load Balancer.",
      ],
    },
    {
      company: "Wolfx Digital Agency",
      badges: [],
      href: "https://wolfx.io",
      location: "Mumbai, India",
      title: "Software Engineer Intern (DevOps & Backend)",
      logoUrl: "/wolfx_logo.jpeg",
      start: "Apr 2021",
      end: "Sep 2021",
      highlights: [
        "Built Customer360 for a Fortune 500 retailer, combining customer records in MongoDB and streaming live updates to the CRM dashboard.",
        "Moved reporting queries to PostgreSQL read replicas to reduce database contention for Spring Boot services.",
        "Designed 30+ REST APIs in Go for a microservices migration and centralized authentication and rate limiting in an API gateway.",
      ],
    },
  ],
  education: [
    {
      school: "SUNY at Binghamton",
      href: "https://www.binghamton.edu/occ/",
      degree: "Master of Science in Computer Science",
      logoUrl: "/bing.jpeg",
      start: "2024",
      end: "Dec 2026",
    },
    {
      school: "NMIMS University",
      href: "https://www.nmims.edu/",
      degree: "Bachelor of Technology in Computer Engineering",
      logoUrl: "/mpstme_logo.jpeg",
      start: "2016",
      end: "Aug 2021",
    },
  ],
  projects: [
    {
      title: "Much Better Comments",
      href: "https://marketplace.visualstudio.com/items?itemName=ShreemauliRaut.much-better-comments",
      dates: "",
      active: true,
      description:
        "A VS Code extension that highlights comments with nine customizable colors across dozens of languages. Uses installed syntax grammars to distinguish comments from code and strings, with no network requests or telemetry.",
      technologies: ["TypeScript", "VS Code API", "TextMate Grammars"],
      links: [
        {
          type: "Marketplace",
          href: "https://marketplace.visualstudio.com/items?itemName=ShreemauliRaut.much-better-comments",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Watch Demo",
          href: "https://potfolio-website.s3.us-west-1.amazonaws.com/My+muchbettercomments.mp4",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://potfolio-website.s3.us-west-1.amazonaws.com/My+muchbettercomments.mp4",
    },
    {
      title: "Bot-Bu",
      href: "https://bot-bu.vercel.app/",
      dates: "Sept 2025 - Oct 2025",
      active: true,
      description:
        "An AI built for the exclusively university and not for the internet",
        technologies: [
          "Next.Js",
          "Tailwind CSS",
          "Pinecone",
          "Express",
          "Gemini",
          "Vercel",
          "Node.js",
          "Express",
        ],
      links: [
        {
          type: "Website",
          href: "https://bot-bu.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "/BotBu.mov",
    },
    {
      title: "Sorcerer's Script",
      href: "https://sorcerers-script.vercel.app/",
      dates: "Oct 2024 - Jan 2025",
      active: true,
      description:
        "Engineered a Wizarding World-themed knowledge base application with React Redux Toolkit",
        technologies: [
          "React.js",
          "React Redux Toolkit",
          "SCSS",
          "OAuth",
          "Mongoose",
          "MongoDB",
          "Node.js",
          "Express",
          "Docker",
        ],
      links: [
        {
          type: "Website",
          href: "https://sorcerers-script.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://potfolio-website.s3.us-west-1.amazonaws.com/vid1.mp4",
    },
  ],
  hackathons: [
    {
      title: "ColorStack | Binghamton University",
      dates: "Sept 2024",
      location: "Binghamton, New York",
      description:
        "Winners of the 'Best UI' Category: Project Name: B-Happening : B-Happening is a dynamic, location-based platform that keeps Binghamton University students informed about real-time events. It allows personalized filtering of events by specific campus locations, enhancing campus life with ease.",
      image:
        "/ColorStack.jpeg",
      links: [],
    },
  ],
} as const;
