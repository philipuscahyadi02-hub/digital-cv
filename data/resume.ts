export const profile = {
  name: "Philipus Cahyadi",
  roles: ["Product Manager"],
  tagline:
    "Product manager who turns stakeholder needs into shipped software and trusted data.",
  location: "North Jakarta, Jakarta",
  email: "philipus.cahyadi02@gmail.com",
  phone: "+62 822 6932 2040",
  social: {
    linkedin: "https://www.linkedin.com/in/philipuscahyadi0211",
    instagram: "https://www.instagram.com/philipus_cahyadi/",
    github: "https://github.com/philipuscahyadi02-hub",
  },
  // Short version for the top of the site: recruiters skim, so lead with who and proof.
  pitch:
    "~4 years across product, business analysis, presales and data in Insurance, Automotive, Logistics, HRMS and B2B. Now product owner and developer on Oona Insurance's in-house BI platform, and building my own products with Claude.",
  stats: [
    { value: "4 yrs", label: "product, BA, presales & data" },
    { value: "20+", label: "client product demos" },
    { value: "6", label: "personal products built with Claude" },
  ],
  summary:
    "A results-driven professional with a strong foundation in Information Systems and a dedication to continuous technological exploration and relevance. I thrive as the key interface, prioritizing direct stakeholder communication to champion innovation and translate strategic needs into practical, high-impact digital solutions. Proven in bridging the gap between presales discovery and technical execution—delivering across diverse sectors including Automotive, Logistics, HRMS, and B2B Platforms—my core strength lies in solutioning complex challenges into actionable roadmaps. I am committed to leading cross-functional teams and ensuring timely, high-quality delivery of every project.",
};

export const education = {
  school: "BINUS University",
  degree: "Bachelor of Information Systems",
  focus: "Business Intelligence",
  graduated: "2023",
  gpa: "3.49 / 4.00",
};

export type Experience = {
  period: string;
  title: string;
  company: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    period: "Jan 2026 — Present",
    title: "Data Analyst — Strategy Division",
    company: "Oona Insurance",
    highlights: [
      "Product owner and developer of Théa, Oona's in-house BI platform, building with Claude: replaced mostly manual Excel reporting with a single source of truth.",
      "Built Théa's Multifinance, Loss Incurred Daily and Digital & Partnership modules, taking each from business request through UAT to production.",
      "Improved Théa's Production and Renewals modules: cross-filtering Channel → Producer slicers, branch drill-down to partner plan, daily trends, like-for-like month comparisons, larger Excel exports and a branch activity report.",
      "Automated Statement of Account (SOA) audit and reconciliation across Finance, Underwriting, Claims and Partnerships, saving 2 mandays per reporting cycle.",
      "Analyzed underwriting, claims and renewal performance across 10 classes of business and 9 distribution channels, modeling GWP and loss ratio across multi-year cohorts.",
      "Hardened 4 daily stored-procedure pipelines, resolving null-handling and schema issues so datasets land before business hours.",
      "Built and tuned self-service Power BI dashboards that cut the team's reliance on manual Excel reporting for business reviews.",
      "Orchestrated the data flow end to end: raw source data → on-premise DWH → analytics DWH → AWS → Théa.",
    ],
  },
  {
    period: "Jun 2025 — Dec 2025",
    title: "Senior Business Analyst & Presales Consultant",
    company: "PT Accelist Lentera Indonesia",
    highlights: [
      "Led full Requirement Gathering for a new Lexus unit implementation, adapting Toyota's existing business processes to the Lexus framework.",
      "Conducted technical assessments across multiple potential projects (ERP for data management, Toyota ERP CR for Surat Jalan, Toyota ticketing for after-sales compliance) to define scope and solution proposals.",
      "Acted as Technical Consultant in Presales, translating client needs into viable technology solutions and supporting internal tools integration design.",
      "Managed product delivery through UAT and Warranty phases, tracking issues, ensuring bug fixes, and leading implementation training.",
      "Headed project documentation and UI/UX design for cross-functional alignment; supported development with test cases across sprints.",
    ],
  },
  {
    period: "Apr 2024 — Dec 2024",
    title: "Project Manager",
    company: "PT Aplikasi Pekerja Indonesia (Jobseeker Company)",
    highlights: [
      "Delivered 20+ product demos to prospective clients within 3 quarters.",
      "Analyzed feedback from 5 enterprise companies, surfacing 10+ customization needs.",
      "Implemented a new documentation standard (timelines, specs, wireframes) used across 5 milestones.",
      "Led a team of 3 developers and standardized the backlog documentation they worked from.",
      "Partnered with UI/UX on 30 custom features, designing some of the mockups myself.",
      "Managed 5 key client accounts, all of which stayed on contract throughout my tenure.",
    ],
  },
  {
    period: "Dec 2023 — Jun 2024",
    title: "Freelance Associate Product Manager",
    company: "Ginantech",
    highlights: [
      "Benchmarked 5 competitor platforms to define the business processes for a B2B platform.",
      "Managed a 30+ item product backlog in ClickUp.",
      "Coordinated with UI/UX to design 12 screens and oversaw 3 MVP release cycles.",
      "Led QA across releases, delivering 9 detailed test reports and catching 45+ bugs before production.",
    ],
  },
  {
    period: "Feb 2022 — Sep 2023",
    title: "Business Analyst",
    company: "PT Accelist Lentera Indonesia",
    highlights: [
      "Served as liaison for 4 business-user teams across automotive and logistics, translating needs into 30+ technical user stories.",
      "Joined 15 requirement-gathering workshops to clarify requirements with business users.",
      "Produced UI/UX wireframes in Figma embedded within FSD, SRS, TSD, and BRD docs for developer handoff.",
      "Led full-cycle testing across 3 enterprise modules.",
      "Trained 50+ end-users: all targeted users stayed active on the system, using about 70% of the requested features.",
    ],
  },
];

export const skills = {
  business: [
    "Requirement Gathering",
    "Process Mapping",
    "User Story Writing",
    "UI/UX Collaboration",
    "Stakeholder Management",
    "UAT & Manual Testing",
    "Documentation (SOP, Functional Specs)",
    "Agile & Scrum",
    "Insurance Portfolio & Loss Ratio Analytics",
    "Data Pipeline Orchestration",
  ],
  tools: [
    "JIRA",
    "Confluence",
    "ClickUp",
    "Figma / Adobe XD",
    "Notion",
    "Microsoft 365",
    "Google Workspace",
    "SQL (DBMS)",
    "SQL Stored Procedures",
    "Power BI / DAX",
    "Data Warehousing (DWH)",
    "API (JSON)",
  ],
  // What I've actually built with Claude: Tama, WangKu, SNITCH, Onikiri, the Transaction Ledger, Let's Study Bible, Moab and this site.
  claude: [
    "Claude Code (agentic coding)",
    "Claude Agent SDK",
    "MCP tool integration",
    "Claude Design (UI prototyping)",
    "Claude Artifacts (rapid prototypes)",
    "AGENTS.md / CLAUDE.md project rules",
    "AI-assisted PRD, architecture & decision logs",
    "Prompt & persona design",
  ],
};

export type Sector = "Insurance" | "Automotive" | "HR Tech" | "Internal & B2B";

export type Project = {
  sector: Sector;
  client: string;
  name: string;
  description: string;
};

export type Build = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  /** Public repo link; omit for private repos. */
  repo?: string;
  /** Live demo link (opens in a new tab). */
  live?: string;
  /** A playable web app: a "Play" button that opens the live site in a new tab. */
  play?: string;
  /** Optional status badge, e.g. "Postponed". */
  status?: string;
  /** Badge colour: "warn" (amber, default) or "info" (violet). */
  statusTone?: "warn" | "info";
  /** Show as a wide card across the whole row. */
  featured?: boolean;
  /** Optional animated preview at the top of the card. */
  preview?: "tama" | "snitch" | "wangku" | "onikiri" | "thea" | "ledger" | "bible" | "moab";
  /** A build guide (.md in /public) shown in a pop-up on the card. */
  guide?: string;
};

export const builds: Build[] = [
  {
    name: "Théa",
    tagline: "In-house BI platform · Oona Insurance",
    description:
      "Replaces mostly manual Excel reports with a single source of truth for the business. As product owner and developer, building with Claude, I built the Multifinance, Loss Incurred Daily and Digital & Partnership modules (partner-to-product drill-down, run rate to budget), and improved Production and Renewals with cross-filtering slicers, branch drill-down to partner plan, daily trends and Excel exports.",
    stack: ["Claude Code", "Next.js", "SQL", "Product Management", "UAT"],
    featured: true,
    preview: "thea",
  },
  {
    name: "Let's Study Bible",
    tagline: "Community Bible-reading app",
    description:
      "A mobile-first web app, in English and Indonesian, for reading the Bible daily as a group. Members join by invite link, log chapters on a visual book map, and follow the group board, streaks, shared notes and monthly certificates. Email reminders run on a daily schedule, and access rules are enforced in the database with row-level security.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "Google Sign-In", "Vercel"],
    repo: "https://github.com/philipuscahyadi02-hub/letsstudybible",
    live: "https://letsstudybible.vercel.app",
    status: "In adoption",
    statusTone: "info",
    preview: "bible",
  },
  {
    name: "Moab",
    tagline: "Coffee shop location comparison",
    description:
      "Pin 2–3 locations in Jakarta or Bandar Lampung and compare residents, offices, campuses, crowd-pullers and competing coffee shops within 1 km. A Python pipeline turns open map and population data into a score with a confidence level, and withholds the score where mapping is too thin. Includes a competitor page and a printable outlet marketing brief. The scoring weights are assumptions, not yet field-validated.",
    stack: ["Next.js", "TypeScript", "MapLibre", "Python", "DuckDB", "Neon Postgres", "Google Places API"],
    live: "https://moab-taupe.vercel.app",
    status: "Blueprint",
    preview: "moab",
  },
  {
    name: "Tama",
    tagline: "Agentic AI desktop companion",
    description:
      "A chibi-anime desktop companion that is also a real agentic AI: chat with memory, a Claude Code terminal, Gmail/Calendar/Drive integration, a Telegram bot, and productivity tools — all running locally with the user's own accounts. Shipped v1.0 with full documentation.",
    stack: ["Electron", "JavaScript", "Claude Code", "Google APIs", "Telegram Bot"],
    repo: "https://github.com/philipuscahyadi02-hub/tama",
    preview: "tama",
  },
  {
    name: "Onikiri",
    tagline: "Two-thumb samurai reflex game",
    description:
      "Enemies rush in from both sides; you strike, parry and unleash. Prototyped first as a Claude Artifact, then shipped as a static, serverless game: daily seeded waves, skill-card builds, an oni boss, unlockable characters, synthesized audio, offline play, and all progress saved in the browser.",
    stack: ["JavaScript", "HTML5 Canvas", "Web Audio", "PWA", "Claude Artifacts", "GitHub Pages"],
    repo: "https://github.com/philipuscahyadi02-hub/onikiri",
    play: "https://philipuscahyadi02-hub.github.io/onikiri/",
    preview: "onikiri",
  },
  {
    name: "SNITCH",
    tagline: "Social bluffing party game",
    description:
      "A 5-minute-per-round bluffing game for 4–8 players on their own phones: one player did it, everyone else knows the truth. Designed end to end — game design doc, PRD, architecture and 21 screen artboards — then built as a playable flow with a server-side Game Master edge function.",
    stack: ["TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "Vercel"],
    play: "https://snitchbylip.vercel.app",
    preview: "snitch",
  },
  {
    name: "Transaction Ledger",
    tagline: "Personal finance ledger · Claude Artifact",
    description:
      "My replacement for WangKu, built for personal use and to learn Claude Artifacts and scheduled jobs. A Claude scheduled job runs every 6 hours, reads bank, e-wallet and ride-hailing emails from Gmail, parses Indonesian amount formats, dedupes by message ID and writes categorised rows to a Google Sheet. The dashboard Artifact reads that sheet live: spend vs budget pace, where the money went, transfers, manual entry, and credit-card/PayLater bill reconciliation.",
    stack: ["Claude Artifacts", "Claude Scheduled Tasks", "Claude Skills", "MCP (Gmail, Sheets)", "Google Sheets", "JavaScript"],
    status: "Personal",
    statusTone: "info",
    preview: "ledger",
    guide: "/builds/transaction-ledger-build.md",
  },
  {
    name: "WangKu",
    tagline: "Personal debt, subscription & paylater ledger",
    description:
      "A personal finance ledger for debts, subscriptions, day-to-day expenses and credit/paylater tracking. Built as an experiment with gstack, a Claude Code agent skill suite; row-level security as the sole security boundary.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    repo: "https://github.com/philipuscahyadi02-hub/wangku",
    status: "Replaced",
    preview: "wangku",
  },
];

export const projects: Project[] = [
  {
    sector: "Insurance",
    client: "Oona Insurance — Internal",
    name: "Théa — In-house BI Platform",
    description:
      "Product owner and developer, building with Claude: improved the Production and Renewals modules, built Multifinance, Loss Incurred Daily and Digital & Partnership, and orchestrated the data flow from raw data through on-premise and analytics warehouses to AWS and the platform.",
  },
  {
    sector: "Insurance",
    client: "Oona Insurance — Internal",
    name: "Power BI Reporting Suite",
    description:
      "Developed Power BI reports for Loss Ratio, Portfolio, Production and more, across Class of Business and Type of Cover; performance-tuned with DAX Studio and VertiPaq Analyzer so stakeholders get daily self-service numbers instead of manual Excel.",
  },
  {
    sector: "Internal & B2B",
    client: "PT Accelist Lentera Indonesia — Internal",
    name: "Procurement Management Module",
    description: "Developing a new module to streamline the procurement process.",
  },
  {
    sector: "Automotive",
    client: "PT Toyota Astra Motor",
    name: "Dealer Financing System",
    description:
      "Designed data mapping across systems to manage credit transactions between manufacturer, dealer, and banks. Delivered transaction reporting dashboards.",
  },
  {
    sector: "Automotive",
    client: "PT Toyota Astra Motor",
    name: "Dealer Financing Improvement",
    description:
      "Built a new feature integrating TAM with banking customer systems for seasonal credit features, cutting manual business process steps via system integration.",
  },
  {
    sector: "Automotive",
    client: "PT Toyota Astra Motor",
    name: "Networking System",
    description: "Contributed to employee data enhancement and reporting system design.",
  },
  {
    sector: "Automotive",
    client: "PT Isuzu Astra Motor Indonesia",
    name: "Customer Application — MY isuzuID",
    description:
      "Led service booking feature development; created operational dashboard specs and coordinated with service providers and dealers.",
  },
  {
    sector: "Internal & B2B",
    client: "GinanTech — Internal",
    name: "B2B Platform",
    description:
      "Conducted product benchmarking and user research interviews; managed development backlog in ClickUp and coordinated UI/UX-developer alignment.",
  },
  {
    sector: "HR Tech",
    client: "Paramount Enterprise International & Lion Super Indo",
    name: "Applicant Tracking System (ATS)",
    description: "Maintained product stability, resolved user issues, and drove upsell features based on feedback.",
  },
  {
    sector: "HR Tech",
    client: "Adarton Asia Pacific & Geprekin",
    name: "Human Resource Management System (HRMS)",
    description:
      "Translated client needs into technical specs (Payroll, Compensation, Attendance), co-designed custom UI, and led post-sales delivery timelines.",
  },
];
