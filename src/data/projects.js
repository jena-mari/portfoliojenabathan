// Keep projects newest first; the grid displays them left to right, then down.
// Set favourite: true to add a star to a project postcard.
export const projects = [
  {
    title: "Unwoven",
    tag: "React · Three.js · Figma",
    role: "Product Designer & Lead Software Developer",
    focus: "Interactive 3D development and the community-board experience",
    image: "/items/unwoven.png",
    demo: "/items/demos/unwoven-demo.mp4",
    message: "Unwoven is an interactive emotional-reflection experience created for the Figma Makeathon Sydney 2026 within six hours. Users write about how they feel and see those emotions represented as personalised 3D knitted ornaments. A snowy forest serves as the project’s community board, giving those individual expressions a shared space.",
    contributions: [
      "Led the group’s software development, with my largest contribution being the creation of the interactive 3D snowy-forest walkthrough.",
      "Built the environment that serves as Unwoven’s community board, translating the team’s concept into an explorable visual experience.",
      "Combined product design and frontend implementation through Figma and a stack incorporating React, Vite, Three.js and Tailwind CSS.",
      "Worked with the group to bring the concept into a functioning prototype within the six-hour makeathon, balancing the visual ambition of the experience with the time available."
    ],
    technologies: [
      "Figma",
      "React",
      "Vite",
      "Three.js",
      "Tailwind CSS",
      "JavaScript",
      "3D Modelling"
    ],
    links: [
      { label: "prototype", href: "https://tarot-hazel-36620836.figma.site/" }
    ]
  },
  {
    title: "Courseo",
    favourite: true,
    tag: "React · TypeScript · FastAPI · LangGraph",
    role: "Full-Stack Engineer",
    focus: "Product design, frontend engineering and frontend–backend integration",
    image: "/items/courseo1.png",
    demo: "/items/demos/courseo-demo.mp4",
    message: "Courseo is my University of Wollongong capstone project: an intelligent academic planning application that helps students build study plans around their degree requirements, academic progress and goals. The platform uses a single-agent LangGraph framework and FastAPI backend to handle degree-specific context, alongside PostgreSQL session memory for multi-turn interactions. Supporting workflows include automated CourseLoop scraping and sanitisation of semi-structured SOLS enrolment text.",
    contributions: [
      "Primarily contributed product design and frontend engineering, shaping how students interact with the planning system and developing the user-facing application using React, TypeScript and Vite.",
      "Designed and implemented interfaces for presenting academic-planning information and interacting with study plans, translating complex degree requirements into a more understandable product experience.",
      "Reviewed the backend database structure to understand how academic information and session data supported frontend functionality.",
      "Examined backend API endpoints, identified areas requiring review, and worked on connecting backend capabilities to the frontend.",
      "Contributed to backend debugging and investigated integration issues, helping align what the interface needed with the data and functionality available from backend services."
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Google Gemini",
      "LangGraph"
    ],
    links: [
      {
        label: "application",
        href: "https://courseo-frontend.onrender.com/"
      },
      {
        label: "frontend repository",
        href: "https://github.com/jena-mari/courseo-frontend"
      },
      {
        label: "backend repository",
        href: "https://github.com/ghimire007/intelli-study-planner-brain"
      }
    ]
  },
  {
    title: "Melloway",
    favourite: true,
    tag: "React · OpenAI · Google Maps",
    role: "Founder & Full-Stack Engineer",
    focus: "Frontend interfaces, AI features and external-service integrations",
    image: "/items/melloway.png",
    message: "Melloway is a Sydney-based social discovery and itinerary-planning application developed for Hack48 Sydney 2026, where our team built a functioning product and pitched it to investors within 48 hours. It turns discoveries from TikTok and Instagram into optimised outings tailored to users’ interests, budgets and groups, with a community feed for sharing, rating and recreating itineraries.",
    contributions: [
      "Founded the project and primarily developed its user interface, AI-powered features and integrations, connecting the social-discovery concept with practical outing-planning functionality.",
      "Built frontend experiences for discovering places, exploring recommendations and working with itineraries, using the application’s React and Vite frontend.",
      "Developed AI-powered recommendation and venue-discovery features using OpenAI’s GPT-4.1-mini, incorporating users’ preferences into the planning experience.",
      "Integrated Google Maps Platform capabilities for maps, location search, venue discovery and route calculations, alongside the Ticketmaster Discovery API for live-event listings.",
      "Worked on connecting publicly indexed TikTok and Instagram content to the discovery experience, helping users move from social inspiration to an actionable plan.",
      "Contributed to the integration of application data and services, including Supabase-backed storage and authentication and browser-local storage for profiles, saved itineraries and favourites."
    ],
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "TypeScript",
      "CSS",
      "Python",
      "Node.js",
      "Express",
      "Supabase/PostgreSQL",
      "OpenAI",
      "Google Maps Platform",
      "Ticketmaster Discovery API",
      "Capacitor"
    ],
    status: "Ongoing development, with Capacitor preparation for mobile deployment and a planned iOS release.",
    links: [
      {
        label: "prototype",
        href: "https://melloway-one.vercel.app/"
      }
    ]
  },
  {
    title: "Louminate",
    tag: "Base44 · AI · MCP · Microsoft Graph",
    role: "Lead Full-Stack Developer — Sole Developer",
    focus: "All software development, AI workflows and system integrations",
    image: "/items/louminate.png",
    message: "Louminate is an AI-powered case management and documentation platform built for Lou’s Place, a Redfern-based daytime drop-in centre supporting women experiencing crisis across Sydney. It transforms frontline conversations into structured case notes and suggested follow-up actions, helping case workers review information and maintain records. The project earned second place at Base44’s Hack for Humanity 2026.",
    contributions: [
      "Completed all software development for the project, while my teammates focused on product design and marketing. I owned the technical implementation across the interface, application logic, AI features and integrations.",
      "Built the case management dashboard and interfaces for reviewing, editing and updating case records, translating the team’s product designs into a functioning application.",
      "Implemented speech transcription and AI-generated case summaries to turn frontline conversations into structured documentation.",
      "Developed automated categorisation and suggested follow-up actions to help organise case information and support case-worker workflows.",
      "Implemented workflows for updating case management records and developed MCP integration work for Lou’s Place’s existing Infoxchange system.",
      "Connected Microsoft 365 through Microsoft Graph API, bringing external-service integrations into the documentation workflow."
    ],
    technologies: [
      "JavaScript",
      "Base44",
      "Python",
      "AI/Speech Transcription",
      "Model Context Protocol (MCP)",
      "Microsoft Graph API",
      "Microsoft 365"
    ],
    links: [
      {
        label: "prototype",
        href: "https://louminate.base44.app/login"
      }
    ]
  },
  {
    title: "The Ward",
    tag: "Unity · C# · 3D",
    role: "Software Developer & Documentation Manager",
    focus: "Player mechanics, gameplay feedback, interface and audiovisual features, testing, and technical documentation",
    image: "/items/the-ward.png",
    cover: "survival",
    message: "The Ward is a first-person zombie survival game set across two floors of an abandoned hospital. Players explore the environment, collect weapons and defend against increasingly difficult enemy waves before reaching the rooftop escape point. The team project combines exploration, first-person combat and wave-based survival, supported by Unity’s rendering, navigation, interface and animation tools.",
    contributions: [
      "Developed core parts of the player experience, including modelling and creating the main character, implementing movement and weapon controls, and working on character animations and weapon assets.",
      "Improved player health controls and health-related feedback, helping players understand and respond to changes in their condition during combat.",
      "Balanced grenade cooldown and ammunition, and reviewed ammunition levels for both guns to refine the combat experience.",
      "Created the first-floor introduction cutscene, added sound effects to relevant gameplay components, and implemented functional volume controls.",
      "Helped design the interface and refined the main menu by incorporating the game logo, splash screen and other presentation improvements.",
      "Tested gameplay features, controls and presentation to check functionality and identify areas needing refinement.",
      "Managed substantial parts of the technical documentation, preparing the Target Platform and System Requirements section, maintaining the project schedule in Appendix 1, and recording group meeting minutes in Appendix 2.",
      "Formatted and proofread the technical document, improving its consistency, layout and overall presentation."
    ],
    technologies: [
      "Unity 6 (6000.3.20f1)",
      "C#",
      "ShaderLab",
      "HLSL",
      "HTML"
    ],
    tools: [
      "Universal Render Pipeline",
      "Input System",
      "AI Navigation",
      "ProBuilder",
      "Unity UI/UGUI",
      "Post Processing",
      "Timeline",
      "Visual Scripting"
    ],
    links: [
      { label: "repository", href: "https://github.com/tahmidabrar06/The-Ward" },
      { label: "game", href: "https://play.unity.com/en/games/33bdbc66-5f4c-4a87-85cd-5c143861e9cb/the-ward-official" }
    ]
  },
  {
    title: "Synapta",
    favourite: true,
    tag: "React · TypeScript · Figma · Docker",
    role: "Software Development Intern",
    focus: "Independent frontend development, UI/UX implementation and production delivery",
    image: "/items/synapta.png",
    message: "Synapta is an Australian AI-powered education platform. During my software development internship, I independently built and deployed its responsive production frontend from scratch within four months, working in an agile startup environment.",
    contributions: [
      "Owned frontend implementation from initial development through to production release, using React, TypeScript, Vite and Docker.",
      "Translated Figma wireframes into interactive, production-ready interfaces, implementing responsive layouts and consistent behaviour across the application.",
      "Established branding guidelines and a reusable design system to maintain visual consistency across components, pages and user interactions.",
      "Built dynamic interface components and animations, combining functional requirements with attention to usability and visual detail.",
      "Identified and resolved frontend issues across core user flows, addressing problems affecting application stability, performance and usability.",
      "Collaborated with engineers through code reviews, iterative development and ongoing product improvements."
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Docker",
      "Figma"
    ],
    links: [
      {
        label: "production website",
        href: "https://www.synapta.com.au/"
      }
    ]
  },
  {
    title: "Shortlist",
    favourite: true,
    tag: "Next.js · Tailwind CSS · OpenAI",
    role: "Lead Frontend Engineer",
    focus: "Frontend implementation, branding and supporting backend debugging",
    image: "/items/shortlist.png",
    message: "Shortlist is an AI-powered hiring copilot that evaluates candidates using GitHub, LinkedIn and résumé information. The project placed third at the OpenAI × January Capital × Lyra × Relevance AI Hackathon, with the initial prototype delivered in three days. The application later expanded to support job-posting creation, interview scheduling, candidate interviews and automated meeting notes.",
    contributions: [
      "Led frontend development and branding, translating the team’s hiring-copilot concept into a functioning application interface.",
      "Built the frontend using Next.js, React and Tailwind CSS, creating the user-facing experience for interacting with the product’s AI-assisted hiring capabilities.",
      "Developed the project’s visual identity and frontend presentation, giving the prototype a cohesive appearance within the hackathon timeframe.",
      "Contributed to backend debugging, helping resolve implementation issues alongside my frontend responsibilities.",
      "Collaborated with the team to deliver the initial working prototype within three days, balancing design, implementation and troubleshooting under a tight deadline."
    ],
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "OpenAI"
    ],
    links: [
      {
        label: "prototype",
        href: "https://shortlist-demo.vercel.app/"
      },
      {
        label: "repository",
        href: "https://github.com/J1ng00/Shortlist"
      }
    ]
  },
  {
    title: "LEMMEKNOW",
    tag: "TypeScript · Gemini",
    role: "team lead & lead developer",
    focus: "Team leadership, rapid prototyping and the private check-in experience",
    image: "/items/lemmeknow.png",
    message: "LEMMEKNOW gives people a private way to keep a trusted circle informed while they are out. Timed photo check-ins bring together location context and travel details, making the experience about sharing useful updates with the people who matter. Our team built the prototype in a single day for Western Sydney Tech Innovators’ Design to Ship hackathon.",
    contributions: [
      "Led the team and development during a one-day hackathon, taking the check-in concept through to a working prototype.",
      "Worked on the experience for timed photo updates, location context and travel details shared with a trusted circle.",
      "Balanced the scope of the product with the short build window to deliver the prototype."
    ],
    technologies: [
      "TypeScript",
      "Gemini"
    ],
    links: [
      {
        label: "prototype",
        href: "https://lemmeknow-neon.vercel.app/"
      },
      {
        label: "repository",
        href: "https://github.com/jena-mari/lemmeknow"
      }
    ]
  },
  {
    title: "ParkSmart",
    tag: "React · Django",
    role: "lead frontend dev & docs",
    focus: "Frontend development and project documentation",
    image: "/items/parksmart.png",
    message: "ParkSmart brings parking-space detection, a live dashboard and predictive availability into one shopping-centre parking system. It combines the current state of the car park with historical information, helping users understand both what is available now and what availability may look like later.",
    contributions: [
      "Led frontend development for the parking system’s user-facing application.",
      "Built the dashboard experience around real-time space detection and availability predictions based on historical data.",
      "Managed the team’s documentation alongside frontend implementation."
    ],
    technologies: [
      "React",
      "Django"
    ],
    links: [
      {
        label: "repository",
        href: "https://github.com/matildamalov/ParkSmart"
      },
      {
        label: "demo video",
        href: "https://drive.google.com/file/d/1gWCw6X2sRfEcJchUjchopJym1N7uNmeA/view"
      }
    ]
  },
  {
    title: "SyncUs",
    tag: "React · FastAPI",
    role: "developer & lead designer",
    focus: "End-to-end product design and matching-algorithm development",
    image: "/items/syncus.png",
    message: "SyncUs is a job-matching platform that brings a React interface, a FastAPI backend and Supabase authentication and data storage together. Its matching algorithm sits at the centre of the product, connecting the job-discovery experience with the information used to identify relevant opportunities.",
    contributions: [
      "Designed the product end to end, shaping the user experience and interface.",
      "Built the matching algorithm at the core of the platform.",
      "Contributed development across an application combining React, FastAPI and Supabase."
    ],
    technologies: [
      "React",
      "FastAPI",
      "Supabase"
    ],
    links: [
      {
        label: "repository",
        href: "https://github.com/shakeelmahdhy/SyncUs"
      },
      {
        label: "prototype",
        href: "https://syncus-1.onrender.com/"
      }
    ]
  },
  {
    title: "Click&Cart",
    tag: "Java · Spring Boot",
    role: "systems analyst",
    focus: "Systems analysis, service integration and debugging",
    image: "/items/click&cart.png",
    message: "Click&Cart is an AI-powered retail application built around a Java and Spring Boot microservice architecture. Working in a team of four, I focused on the connections between three separate systems: understanding their responsibilities, investigating integration problems and helping the services work together as one application.",
    contributions: [
      "Analysed how three separate systems needed to connect within the team’s retail application.",
      "Investigated and debugged integration issues between services.",
      "Coordinated work across the systems to help bring the microservice application together."
    ],
    technologies: [
      "Java",
      "Spring Boot"
    ],
    links: [
      {
        label: "repository",
        href: "https://github.com/gyl099/Click-Cart-AI-Powered-Online-Retail-Microservice-Application"
      },
      {
        label: "write-up",
        href: "https://docs.google.com/document/d/1iZtYhYa3kvg-kgp4eZ4vQPwE5QtG1eZk0PSMxtO5jj4/edit?usp=sharing"
      }
    ]
  },
  {
    title: "Sales & Discount Analysis",
    tag: "RapidMiner · Excel",
    role: "data analyst",
    focus: "Retail data analysis and decision-tree modelling",
    image: "/items/rapidminer.png",
    message: "This retail analysis examines how sales, profit and discounting relate to one another. Using RapidMiner and Excel, I explored the retailer’s data and built a decision tree model to make the patterns easier to interpret, connecting the analysis to practical questions about discounting and business performance.",
    contributions: [
      "Analysed a retailer’s sales, profit and discount trends.",
      "Built a decision tree model in RapidMiner to investigate patterns in the data.",
      "Presented the analysis in a report focused on findings a business could use."
    ],
    technologies: [
      "RapidMiner",
      "Excel"
    ],
    links: [
      {
        label: "report",
        href: "https://docs.google.com/document/d/1xMOsS9yl2q9qj-TjyMElchtwOrHyNdoW4XV4CQxeqxw/edit?tab=t.0"
      }
    ]
  },
  {
    title: "Café Pomodoro",
    tag: "React · Vite",
    role: "personal project",
    focus: "Focus-timer development and a café-inspired interface",
    image: "/items/cafe-pomodoro.png",
    message: "Café Pomodoro pairs a customisable focus timer with a built-in to-do list in a cosy café setting. The personal project brings task planning and timed work sessions into the same space, with an atmosphere designed for people who enjoy a little ambience while they concentrate.",
    contributions: [
      "Built the application as a personal project using React and Vite.",
      "Combined a customisable Pomodoro timer with a built-in to-do list.",
      "Created the café-inspired presentation around the focus and task-planning experience."
    ],
    technologies: [
      "React",
      "Vite"
    ],
    links: [
      {
        label: "repository",
        href: "https://github.com/jena-mari/cafe-pomodoro"
      },
      {
        label: "prototype",
        href: "https://cafe-pomodoro.vercel.app/"
      }
    ]
  },
  {
    title: "Data Analytics Externship",
    tag: "Python · pandas",
    role: "data analyst",
    focus: "Exploratory analysis, statistical relationships and clustering",
    image: "/items/data-analytics.png",
    message: "During the Webacy × Extern Data Analytics Externship, I used Python and pandas to investigate smart-contract vulnerability data through three complementary analyses. The work moves from the frequency of risk tags to relationships between variables and groups of similar contracts, offering different ways to understand patterns in the dataset.",
    contributions: [
      "Examined how frequently smart-contract risk tags appeared in the dataset.",
      "Analysed relationships using the Phi coefficient and point-biserial correlation.",
      "Applied hierarchical clustering to explore groups and vulnerability patterns."
    ],
    technologies: [
      "Python",
      "pandas"
    ],
    links: [
      {
        label: "repository",
        href: "https://github.com/jena-mari/data-analytics-externship"
      }
    ]
  }
]
