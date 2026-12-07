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
export const PITCH =
  "Software developer at Shoothill. I build AI workflows that are still running after the demo ends.";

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
    title: "Figma → spec agent",
    via: "Claude Code · Figma MCP",
    status: "shipped",
    summary:
      "Paste a Figma handoff and it reads every screen, then writes two reports in under two minutes: plain English for the client, technical for the developer. Every question is backed by evidence from the design.",
    steps: ["Figma link", "Read every screen", "Client report", "Developer report"],
    image: {
      src: "/project-figma-agent.png",
      alt: "Figma spec agent: choosing the entry point for a project",
      width: 3002,
      height: 1874,
    },
  },
  {
    no: "02",
    featured: true,
    title: "Shopify product automation",
    via: "n8n · LLM · Shopify Admin API",
    node: { title: "Shopify automation" },
    status: "live",
    summary:
      "Live in production for a Shoothill client. Product photos land in Drive, get cropped and re-backgrounded, an LLM writes titles and descriptions from the images, and a 25-node n8n workflow publishes them to Shopify.",
    steps: ["Drive upload", "Crop + background", "LLM writes copy", "Publish to Shopify"],
    figure: "n8n-workflow",
  },
  {
    no: "03",
    featured: true,
    title: "ASP.NET → Hono migration",
    via: "Hono · Cloudflare Workers · Postgres (Neon) · Drizzle",
    node: { title: "ASP.NET → Hono", via: "Hono · Workers · Postgres · Drizzle" },
    status: "shipped",
    summary:
      "A strangler-fig toolkit for moving a legacy ASP.NET + SQL Server backend onto Hono on Cloudflare Workers one endpoint at a time, with responses matched byte for byte so the client can't tell which backend answered. It handles any number of endpoints; on a production CRM it moved 200+ endpoints and 130+ tables while the app stayed fully usable.",
    steps: ["Strangler Worker", "JWTs valid both ways", "Guarded data CLIs", "Port every endpoint", "Rehearsed cutover"],
  },
  {
    no: "04",
    featured: true,
    title: "Life-OS",
    via: "Hermes Agent · Python · OpenRouter · Obsidian · Telegram",
    node: { via: "Hermes Agent · Python · Pi 5" },
    status: "running",
    summary:
      "A personal AI operating system that runs 24/7 on a Raspberry Pi 5. It reads a 132-note Obsidian vault, runs 18 scheduled jobs and hands work to five specialist agents, then sends one Telegram message: a 06:00 brief with exactly two tasks, each tied to a quarterly goal. In daily use since May 2026.",
    steps: ["Vault + live data", "18 scheduled jobs", "Five specialist agents", "One 06:00 brief"],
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
    no: "05",
    title: "Bench: eBay deal finder",
    via: "Next.js · Supabase · OpenRouter · Hermes Agent · Raspberry Pi",
    node: { title: "Bench deal finder", via: "Next.js · Supabase · Hermes · Pi" },
    status: "running",
    summary:
      "Finds underpriced faulty electronics on eBay UK for a refurb side business. Every hour a Raspberry Pi runs about 50 searches, a vision model reads each shortlisted listing's text and photos for faults and red flags, and the deal calculator prices the repair against a sold-price guide. Good deals reach Telegram with a ready-to-send question for the seller.",
    steps: ["Hourly eBay search", "AI reads text + photos", "Code prices the deal", "Telegram alert"],
    link: { label: "Code on GitHub", href: "https://github.com/erinnod/bench" },
    notes: {
      title: "The AI reads, the code decides",
      items: [
        "The model only reports what a listing states or shows. Every price and verdict comes from the tested deal calculator.",
        "Alerts are a delivery handshake: a batch only counts as sent once delivery is confirmed, so a failed send repeats instead of vanishing.",
        "Money is whole pence end to end and each fact is stored once, so profit, cash and stock are derived and can't double count.",
      ],
    },
  },
];

/** The run's nodes, in order: index i here is node i on the canvas and in `SCENES`. */
export const RUN_PROJECTS: readonly Project[] = PROJECTS.filter((p) => p.featured);
/** Listed under the run, with a preview, instead of taking a node. */
export const MORE_PROJECTS: readonly Project[] = PROJECTS.filter((p) => !p.featured);
