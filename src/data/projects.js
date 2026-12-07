// Keep projects newest first; the grid displays them left to right, then down.
// Set favourite: true to add a star to a project postcard.
export const projects = [
  {
    title: "Unwoven",
    tag: "Product Design · 3D · Prototyping",
    role: "product designer & developer",
    image: "/items/unwoven.png",
    message:
      "A reflective space that turns written emotions into 3D knitted ornaments shaped by how you feel. Built with Team Guacamole for the Sydney Figma Makeathon 2026, where I worked on product design and development, including a 3D walkthrough of a snowy forest that serves as the community board.",
    links: [],
  },
  {
    title: "Courseo",
    favourite: true,
    tag: "JavaScript · TypeScript · Python · LLMs",
    role: "lead frontend engineer + backend debugging",
    image: "/items/courseo1.png",
    message:
      "Capstone project. Built an AI-powered, degree-aware academic planning platform using a microservices architecture and large language models (LLMs) to generate personalised study plans tailored to students’ degree requirements, academic progress, and goals.",
    links: [
      { label: "application", href: "https://courseo-frontend.onrender.com/" },
      { label: "code", href: "https://github.com/jena-mari/courseo-frontend" },
    ],
  },
  {
    title: "Melloway",
    favourite: true,
    tag: "JavaScript · Python · Route Optimisation",
    role: "founder & full-stack developer",
    image: "/items/melloway.png",
    message:
      "Building a Sydney-based app that transforms TikTok and Instagram discoveries into optimised itineraries, with a community feed for sharing, rating, and recreating outings tailored to users’ interests, budgets, and groups.",
    links: [
      { label: "demo", href: "https://melloway-one.vercel.app/" },
    ],
  },
  {
    title: "Louminate",
    tag: "JavaScript · Python · Algorithms",
    role: "lead full-stack developer",
    image: "/items/louminate.png",
    message:
      "Developed an AI-assisted product for a Sydney non-profit to transform frontline conversations into structured notes and follow-up actions, integrating speech transcription, AI summarisation, categorisation, CMS updates, and Microsoft 365 to meet stakeholder needs.",
    links: [
      { label: "demo", href: "https://louminate.base44.app/login" }
    ],
  },
  {
    title: "Sarge",
    tag: "JavaScript · Python · Algorithms",
    role: "full-stack developer",
    image: "/items/sarge.png",
    message:
      "A community renewable-energy prototype for Wollongong — helping solar contributors explore sharing spare energy, earning Sarge Credits, and tracking their community impact. Built with interactive dashboards and mock data to bring the idea to life.",
    links: [
      { label: "prototype", href: "https://sarge-ten.vercel.app/onboarding" },
      { label: "code", href: "https://github.com/jena-mari/sarge" },
      { label: "algorithm", href: "https://github.com/jena-mari/sarge" },
    ],
  },
  {
    title: "Synapta",
    favourite: true,
    tag: "React · TypeScript",
    role: "lead frontend dev & ui/ux designer",
    image: "/items/synapta.png",
    message:
      "Synapta's production website, built from the ground up during my software development internship. I led the frontend, set up the company's branding and design system, and shipped a responsive site the company actually uses — it also earned me a Letter of Commendation from the team.",
    links: [{ label: "live site", href: "https://www.synapta.com.au/" }],
  },
  {
    title: "Shortlist",
    favourite: true,
    tag: "Next.js · OpenAI",
    role: "lead frontend dev",
    image: "/items/shortlist.png",
    message:
      "3rd place at the OpenAI × January Capital × Lyra × Relevance AI hackathon. An AI hiring copilot that screens candidates using their GitHub, LinkedIn, and résumé — I led the frontend and branding, plus jumped into backend debugging to help ship it in three days.",
    links: [
      { label: "prototype", href: "https://shortlist-demo.vercel.app/" },
      { label: "code", href: "https://github.com/J1ng00/Shortlist" },
    ],
  },
  {
    title: "LEMMEKNOW",
    tag: "TypeScript · Gemini",
    role: "team lead & lead developer",
    image: "/items/lemmeknow.png",
    message:
      "A private safety check-in app — timed photo updates, location context, and travel details shared with a trusted circle. Built in a single day for the Western Sydney Tech Innovators 'Design to Ship' hackathon, where I led the team.",
    links: [
      { label: "prototype", href: "https://lemmeknow-neon.vercel.app/" },
      { label: "code", href: "https://github.com/jena-mari/lemmeknow" },
    ],
  },
  {
    title: "ParkSmart",
    tag: "React · Django",
    role: "lead frontend dev & docs",
    image: "/items/parksmart.png",
    message:
      "A smart parking system for a shopping centre — real-time space detection, a live dashboard, and predictive availability based on historical data. I led the frontend and managed documentation for the team.",
    links: [
      { label: "code", href: "https://github.com/matildamalov/ParkSmart" },
      { label: "demo video", href: "https://drive.google.com/file/d/1gWCw6X2sRfEcJchUjchopJym1N7uNmeA/view" },
    ],
  },
  {
    title: "SyncUs",
    tag: "React · FastAPI",
    role: "developer & lead designer",
    image: "/items/syncus.png",
    message:
      "An intelligent job-matching platform — FastAPI backend, Supabase for auth and data, React frontend. I designed the product end-to-end and built the matching algorithm at its core.",
    links: [
      { label: "code", href: "https://github.com/shakeelmahdhy/SyncUs" },
      { label: "prototype", href: "https://syncus-1.onrender.com/" },
    ],
  },
  {
    title: "Click&Cart",
    tag: "Java · Spring Boot",
    role: "systems analyst",
    image: "/items/click&cart.png",
    message:
      "An AI-powered microservice retail app, built with a team of four. My job was gluing three separate systems together — organising, debugging, and making sure everything actually talked to each other.",
    links: [
      {
        label: "code",
        href: "https://github.com/gyl099/Click-Cart-AI-Powered-Online-Retail-Microservice-Application",
      },
      {
        label: "write-up",
        href: "https://docs.google.com/document/d/1iZtYhYa3kvg-kgp4eZ4vQPwE5QtG1eZk0PSMxtO5jj4/edit?usp=sharing",
      },
    ],
  },
  {
    title: "Sales & Discount Analysis",
    tag: "RapidMiner · Excel",
    role: "data analyst",
    image: "/items/rapidminer.png",
    message:
      "Built a decision tree model in RapidMiner to dig into a retailer's sales, profit, and discount trends — turning raw spreadsheets into something a business could actually act on.",
    links: [
      {
        label: "report",
        href: "https://docs.google.com/document/d/1xMOsS9yl2q9qj-TjyMElchtwOrHyNdoW4XV4CQxeqxw/edit?tab=t.0",
      },
    ],
  },
  {
    title: "Café Pomodoro",
    tag: "React · Vite",
    role: "personal project",
    image: "/items/cafe-pomodoro.png",
    message:
      "A self-indulgent little build: a customisable Pomodoro timer with a built-in to-do list, wrapped in a cozy café atmosphere for anyone who focuses better with ambience.",
    links: [
      { label: "code", href: "https://github.com/jena-mari/cafe-pomodoro" },
      { label: "prototype", href: "https://cafe-pomodoro.vercel.app/" },
    ],
  },
  {
    title: "Data Analytics Externship",
    tag: "Python · pandas",
    role: "data analyst",
    image: "/items/data-analytics.png",
    message:
      "Three analyses built during the Webacy x Extern Data Analytics Externship: frequency analysis of smart-contract risk tags, correlation analysis (Phi coefficient & point-biserial), and hierarchical clustering to surface vulnerability patterns.",
    links: [{ label: "code", href: "https://github.com/jena-mari/data-analytics-externship" }],
  },
]
