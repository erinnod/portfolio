export type ProjectStatus = "shipped" | "live" | "running" | "in-progress" | "paused";
// "wip" is its own cool tone: signal orange stays reserved for live wires and the primary action.
export type StatusTone = "ok" | "wip" | "muted";

export interface ProjectImage { src: string; alt: string; width: number; height: number }

/** A figure drawn in code instead of a raster (crisp at any size). */
export type ProjectFigure = "n8n-workflow";

export interface Project {
  no: string;
  title: string;
  via: string;
  status: ProjectStatus;
  summary: string;
  steps: readonly string[];
  link?: { label: string; href: string };
  image?: ProjectImage;
  figure?: ProjectFigure;
  /** A short titled list under the pipeline: how the thing is kept honest in production. */
  notes?: { title: string; items: readonly string[] };
  /** Shorter label/stack for the graph's node card, where each must fit one line; the panel shows the full ones. */
  node?: { title?: string; via?: string };
  /** Runs as a node on the canvas. The canvas holds at most 7; everything else is listed under "More work". */
  featured?: true;
}

const EMAIL_USER = "noderin1";
const EMAIL_DOMAIN = ["gmail", "com"] as const;
/** Shown on the page so scrapers can't harvest it; the real address only exists once someone clicks to copy. */
export const EMAIL_DISPLAY = `${EMAIL_USER} [at] ${EMAIL_DOMAIN[0]} (dot) ${EMAIL_DOMAIN[1]}`;
export function emailAddress(): string {
  return `${EMAIL_USER}@${EMAIL_DOMAIN.join(".")}`;
}
export const GITHUB = "https://github.com/erinnod";
export const LINKEDIN = "https://www.linkedin.com/in/erin-nodland/";
export const ROLE = "AI engineer at Shoothill";
/** Kept soft on purpose: the site is public, so it invites a chat rather than announcing a job hunt. */
export const AVAILABILITY = "Open to a chat about AI automation";
/** The toolbar's short form of AVAILABILITY, where space is tight. */
export const AVAILABILITY_SHORT = "Open to a chat";
export const PITCH = `${ROLE}. I build AI workflows that are still running after the demo ends.`;

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  live: "Shipped · live in production",
  running: "Running",
  "in-progress": "In progress",
  paused: "Paused",
};

export const STATUS_TONE: Record<ProjectStatus, StatusTone> = {
  shipped: "ok",
  live: "ok",
  running: "ok",
  "in-progress": "wip",
  paused: "muted",
};

export const PROJECTS: readonly Project[] = [
  {
    no: "01",
    featured: true,
    title: "AI factory",
    via: "Claude Code routines · TypeScript · Cloudflare Workers · Postgres",
    node: { via: "Claude Code · Workers · Postgres" },
    status: "live",
    summary:
      "One click on a ticket or task hands the work to a Claude Code agent that reproduces the bug with a failing test, fixes the root cause, passes an independent review and a security scan, and pushes to development for a person to test. Vulnerable packages and failed release builds start it with no click. In its first 12 days it landed 12 jobs in 3 repositories, including a Rust security fix, a critical XSS patch and 3 unblocked release builds; 8 of 10 tasks reached ready-to-test at the first click and no fix has been reopened. I designed and built it alone in 16 days.",
    steps: ["Fix with AI", "Failing test first", "Root-cause fix", "Review + security scan", "Push to development"],
    notes: {
      title: "Built so a person can trust it",
      items: [
        "It pushes to the development branch only and never deploys: a person tests every fix and merges it.",
        "It stops and asks instead of acting on migrations, sign-in or permissions, billing, deleting data, or changes over about ten files.",
        "A self-review gate makes the agent fix defects in its own change instead of listing them: after it, 3 of 6 runs caught and fixed their own mistake before pushing.",
      ],
    },
  },
  {
    no: "02",
    featured: true,
    title: "ASP.NET → Hono migration",
    via: "Claude Code skills · Hono · Cloudflare Workers · Postgres (Neon)",
    node: { title: "ASP.NET → Hono", via: "Claude Code · Hono · Workers · Neon" },
    status: "shipped",
    summary:
      "A set of Claude Code skills that move a legacy ASP.NET + SQL Server backend onto Hono on Cloudflare Workers with the strangler-fig pattern: one endpoint at a time, with responses matched byte for byte so the client can't tell which backend answered. It handles any number of endpoints and has migrated three apps; on a production CRM it moved 200+ endpoints and 130+ tables while the app stayed fully usable.",
    steps: ["Strangler Worker", "JWTs valid both ways", "Guarded data CLIs", "Port every endpoint", "Rehearsed cutover"],
    link: { label: "Write-up on GitHub", href: "https://github.com/erinnod/aspnet-to-hono" },
  },
  {
    no: "03",
    featured: true,
    title: "Sentinel",
    via: "TypeScript · Cloudflare Workers · Workflows · D1 · R2 · Workers AI",
    node: { via: "Workers · Workflows · D1 · Workers AI" },
    status: "live",
    summary:
      "A hosted security-testing service I built solo for Shoothill's teams. A team uploads its code, gives the address of its web app, or both, and 84 code checks and 38 live checks in 11 packs return findings with proof and an HTML/PDF report. Each run is a Cloudflare Workflow, and code scans are cut into steps that fit a Worker's CPU and memory limits. AI only advises: a finding is confirmed by the engine's own checks, never by the model.",
    steps: ["Code and/or URL", "84 code + 38 live checks", "Proof for each finding", "HTML/PDF report"],
    notes: {
      title: "Honest by design",
      items: [
        "A check that couldn't run is reported as blocked, never passed, so a report never calls an app safe just because it found nothing.",
        "Live tests that change data are opt-in, DELETE is refused in six places, and the report lists every change so it can be undone.",
        "An eval runs the real engine over 275 code test apps and 89 live test sites with known answers: all 11,951 scored code results and 1,808 live results match.",
      ],
    },
  },
  {
    no: "04",
    featured: true,
    title: "AgentResearch",
    via: "TanStack Start · React · Cloudflare Workers · D1 · Drizzle",
    node: { via: "TanStack · Workers · D1 · Drizzle" },
    status: "live",
    summary:
      "A live research platform, open to anyone. Set a question and attach your own documents; AI agents find sources, review them and write a report where every claim cites a web page or a specific uploaded file. I wrote most of it: 276 of about 390 commits.",
    steps: ["Question + documents", "Agents gather sources", "Review every source", "Report with citations"],
    notes: {
      title: "Built to be trusted",
      items: [
        "Document collections have per-user permissions, checked when a task starts, and search stays inside the collection it was given.",
        "Citations are checked live, so a link stops working the moment someone loses access to the document behind it.",
        "Document text is treated strictly as data, so a poisoned document can't redirect the agents.",
      ],
    },
  },
  {
    no: "05",
    featured: true,
    title: "Life-OS",
    via: "Hermes Agent · Python · OpenRouter · Obsidian · Telegram",
    node: { via: "Hermes Agent · Python · Pi 5" },
    status: "running",
    summary:
      "A personal AI operating system that runs 24/7 on a Raspberry Pi 5. It reads a 245-note Obsidian vault, runs 28 scheduled jobs and hands work to five specialist agents, then sends one Telegram message: a 06:00 brief with exactly two tasks, each tied to a quarterly goal. In daily use since May 2026.",
    steps: ["Vault + live data", "28 scheduled jobs", "Five specialist agents", "One 06:00 brief"],
    link: { label: "Write-up on GitHub", href: "https://github.com/erinnod/life-os-agent" },
    notes: {
      title: "Built to stay up",
      items: [
        "Caught a silent outage: jobs kept firing but nothing arrived. Delivery is now tracked, so a green check can't hide a broken system.",
        "The daily model rotator won't save a new list unless at least three fallback models survive.",
        "Jobs that need no judgement run as plain scripts, so half the schedule costs zero tokens.",
      ],
    },
  },
  {
    no: "06",
    title: "Figma → spec agent",
    via: "Claude Code · Figma MCP",
    status: "shipped",
    summary:
      "Paste a Figma handoff and it reads every screen, then writes two reports in under two minutes: plain English for the client, technical for the developer. Every question is backed by evidence from the design.",
    steps: ["Figma link", "Read every screen", "Client report", "Developer report"],
    link: { label: "Write-up on GitHub", href: "https://github.com/erinnod/figma-spec-agent" },
    image: {
      src: "/project-figma-agent.png",
      alt: "Figma spec agent: choosing the entry point for a project",
      width: 3002,
      height: 1874,
    },
  },
  {
    no: "07",
    title: "Shopify product automation",
    via: "n8n · LLM · Shopify Admin API",
    node: { title: "Shopify automation" },
    status: "shipped",
    summary:
      "Built and delivered for a Shoothill client. Product photos land in Drive, get cropped and re-backgrounded, an LLM writes titles and descriptions from the images, and a 25-node n8n workflow publishes them to Shopify.",
    steps: ["Drive upload", "Crop + background", "LLM writes copy", "Publish to Shopify"],
    figure: "n8n-workflow",
  },
  {
    no: "08",
    title: "Bench: eBay deal finder",
    via: "Next.js · Supabase · OpenRouter · Hermes Agent · Raspberry Pi",
    node: { title: "Bench deal finder", via: "Next.js · Supabase · Hermes · Pi" },
    status: "running",
    summary:
      "Finds underpriced faulty electronics on eBay UK for a refurb side business. Every hour a Raspberry Pi runs about 50 searches, a vision model reads each shortlisted listing's text and photos for faults and red flags, and the deal calculator prices the repair against a sold-price guide. Good deals reach Telegram with a ready-to-send question for the seller.",
    steps: ["Hourly eBay search", "AI reads text + photos", "Code prices the deal", "Telegram alert"],
    notes: {
      title: "The AI reads, the code decides",
      items: [
        "The model only reports what a listing states or shows. Every price and verdict comes from the tested deal calculator.",
        "Alerts are a delivery handshake: a batch only counts as sent once delivery is confirmed, so a failed send repeats instead of vanishing.",
        "Money is whole pence end to end and each fact is stored once, so profit, cash and stock are derived and can't double count.",
      ],
    },
  },
  {
    no: "09",
    title: "Talus",
    via: "React Native · Expo · SQLite · Supabase",
    status: "live",
    summary:
      "An offline-first bouldering log, live on the App Store. Climbers log a session at the crag with no signal; the phone is the source of truth and it syncs to Supabase once they're back in range. Built solo end to end, from stats and coaching insights to payments and over-the-air updates.",
    steps: ["Log at the crag", "Saved on the phone", "Sync when online", "Stats + coaching"],
    link: { label: "Write-up on GitHub", href: "https://github.com/erinnod/talus-app" },
  },
];

/** The run's nodes, in order: index i here is node i on the canvas and in `SCENES`. */
export const RUN_PROJECTS: readonly Project[] = PROJECTS.filter((p) => p.featured);
/** Listed under the run, with a preview, instead of taking a node. */
export const MORE_PROJECTS: readonly Project[] = PROJECTS.filter((p) => !p.featured);
