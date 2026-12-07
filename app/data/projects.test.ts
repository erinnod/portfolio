import { test } from "node:test";
import assert from "node:assert/strict";
import { MORE_PROJECTS, PROJECTS, RUN_PROJECTS, STATUS_TONE } from "./projects.ts";
import { SCENES, statusLine, OVER } from "../lib/timeline.ts";

test("nine projects numbered 01–09, featured first", () => {
  assert.deepEqual(PROJECTS.map((p) => p.no), ["01", "02", "03", "04", "05", "06", "07", "08", "09"]);
});

test("only built work is on the canvas: the RAG assistant and multi-agent outreach are still on Erin's todo list", () => {
  for (const p of PROJECTS) assert.doesNotMatch(`${p.title} ${p.summary}`, /RAG|outreach|multi-agent/i, p.title);
});

test("every featured project is one node in one scene; the rest are listed under More work", () => {
  assert.deepEqual([...SCENES.flat()].sort(), RUN_PROJECTS.map((_, i) => i));
  // Strongest production AI evidence first (Erin approved the order 2026-12-07).
  assert.deepEqual(RUN_PROJECTS.map((p) => p.title), ["AI factory", "ASP.NET → Hono migration", "Sentinel", "AgentResearch", "Life-OS"]);
  assert.deepEqual(MORE_PROJECTS.map((p) => p.no), ["06", "07", "08", "09"]);
});

test("the status line names each node by its own number", () => {
  assert.equal(statusLine(OVER), `Executing node ${RUN_PROJECTS[0].no}`);
});

test("the canvas holds at most seven slots, the More work card included (an eighth runs off the 860-high world)", () => {
  const slots = RUN_PROJECTS.length + (MORE_PROJECTS.length > 0 ? 1 : 0);
  assert.ok(slots <= 7, `${RUN_PROJECTS.length} featured + More work card`);
});

test("statuses match Erin's vault as of 2026-12-07", () => {
  const byTitle = Object.fromEntries(PROJECTS.map((p) => [p.title, p.status]));
  assert.equal(byTitle["AI factory"], "live");
  assert.equal(byTitle["Sentinel"], "live");
  assert.equal(byTitle["AgentResearch"], "live");
  assert.equal(byTitle["Talus"], "live");
  assert.equal(byTitle["Figma → spec agent"], "shipped");
  // Delivered, but the client no longer uses it (Work/portfolio.md), so it is no longer "live in production".
  assert.equal(byTitle["Shopify product automation"], "shipped");
  assert.equal(byTitle["Life-OS"], "running");
  assert.equal(byTitle["ASP.NET → Hono migration"], "shipped");
  assert.equal(byTitle["Bench: eBay deal finder"], "running");
});

test("only public repos are linked (checked logged out 2026-12-07: bench is private again and 404s; the write-up repos load)", () => {
  assert.deepEqual(PROJECTS.flatMap((p) => (p.link ? [p.link.href] : [])), [
    "https://github.com/erinnod/aspnet-to-hono",
    "https://github.com/erinnod/life-os-agent",
    "https://github.com/erinnod/figma-spec-agent",
    "https://github.com/erinnod/talus-app",
  ]);
});

test("no client names, live app URLs or addresses anywhere on the page", () => {
  for (const p of PROJECTS) {
    const text = [p.title, p.via, p.summary, ...p.steps, ...(p.notes?.items ?? []), p.node?.title ?? "", p.node?.via ?? ""].join(" ");
    assert.doesNotMatch(text, /workers\.dev|vercel\.app|ontarget|aquaforce|\d+\.\d+\.\d+\.\d+|Sharmans|Darwin|\bBase\b|simon/i, p.title);
  }
});

test("AI factory carries the results from Erin's guide (verified 2026-12-07), and nothing that names a client", () => {
  const f = PROJECTS.find((p) => p.title === "AI factory")!;
  assert.equal(f.status, "live");
  assert.match(f.summary, /12 jobs in 3 repositories/);
  assert.match(f.summary, /8 of 10 tasks/);
  assert.match(f.summary, /built it alone/);
  assert.ok(f.notes && f.notes.items.some((n) => /development branch only/.test(n)), "the human gate");
});

test("Bench leads with the agent loop and keeps the setup off the page", () => {
  const b = PROJECTS.find((p) => p.title === "Bench: eBay deal finder")!;
  assert.equal(b.status, "running");
  assert.match(b.via, /OpenRouter/);
  assert.match(b.summary, /photos/);
  assert.match(b.summary, /Telegram/);
  assert.ok(b.steps.length <= 5);
  assert.ok(b.notes && b.notes.items.length <= 3);
  // No live app URL (it's sign-in only), secrets, chat ids or Pi details.
  for (const text of [b.summary, b.via, ...b.steps, ...(b.notes?.items ?? [])]) {
    assert.doesNotMatch(text, /vercel\.app|\d+\.\d+\.\d+\.\d+|secret|token|chat id|crontab|ssh/i);
  }
});

test("no project status spends the signal orange (reserved for live wires and the primary action)", () => {
  for (const [status, tone] of Object.entries(STATUS_TONE)) assert.notEqual(tone, "signal", status);
});

test("migration project reflects Erin's write-up: strangler-fig ASP.NET → Hono on Workers, real scale, no stale crawl-agent copy", () => {
  const m = PROJECTS.find((p) => p.title === "ASP.NET → Hono migration")!;
  assert.equal(m.status, "shipped");
  assert.match(m.via, /Hono/);
  assert.match(m.via, /Cloudflare Workers/);
  assert.match(m.summary, /strangler-fig/i);
  // Not capped at a number: the CRM had 200+ endpoints, and the method scales to any count (Erin, 2026-10-01).
  assert.match(m.summary, /200\+ endpoints/);
  assert.match(m.summary, /any number of endpoints/i);
  for (const text of [m.summary, ...m.steps]) assert.doesNotMatch(text, /~200/);
  assert.match(m.summary, /130\+ tables/);
  for (const text of [m.summary, m.via, ...m.steps]) {
    assert.doesNotMatch(text, /blocked|harden|in progress|Browser Use|Playwright|crawl/i);
  }
});

test("every project gets its own scene (the morning brief is part of Life-OS, not a separate node)", () => {
  assert.ok(SCENES.every((ids) => ids.length === 1));
  assert.ok(!PROJECTS.some((p) => /morning brief/i.test(p.title)));
});

test("Life-OS reflects Erin's write-up: always-on agent, scheduled jobs, one daily brief", () => {
  const l = PROJECTS.find((p) => p.title === "Life-OS")!;
  assert.equal(l.status, "running");
  assert.match(l.via, /Hermes Agent/);
  assert.match(l.summary, /Raspberry Pi 5/);
  // Figures from the vault, 2026-12-07: 245 notes, 28 jobs (W46 team brief); Erin confirmed it is still running.
  assert.match(l.summary, /245-note/);
  assert.match(l.summary, /28 scheduled jobs/);
  assert.match(l.summary, /06:00/);
  assert.match(l.summary, /since May 2026/);
  assert.ok(l.steps.length <= 5);
  // A public page: engineering facts only, nothing personal from the vault.
  for (const text of [l.summary, l.via, ...l.steps, l.node?.via ?? ""]) {
    assert.doesNotMatch(text, /Simon|Garmin|sleep|gym|laundry|anime|military|Ellie|partner|Shoothill/i);
  }
});

test("email is shown scraper-resistant and only assembled from parts", async () => {
  const mod = await import("./projects.ts");
  assert.equal(mod.EMAIL_DISPLAY, "noderin1 [at] gmail (dot) com");
  assert.equal(mod.emailAddress(), ["noderin1", "gmail.com"].join("@"));
  // No export carries the plain address as a ready-made string.
  for (const [name, value] of Object.entries(mod)) {
    if (typeof value === "function") continue;
    assert.doesNotMatch(JSON.stringify(value) ?? "", /noderin1@/, name);
  }
});

test("contact routes include GitHub", async () => {
  const mod = await import("./projects.ts");
  assert.equal(mod.GITHUB, "https://github.com/erinnod");
});

test("Life-OS shows how it stays reliable, without mapping the setup for an attacker", () => {
  const l = PROJECTS.find((p) => p.title === "Life-OS")!;
  assert.ok(l.notes && l.notes.items.length >= 2 && l.notes.items.length <= 3, "two or three reliability notes");
  assert.ok(l.notes.items.some((n) => /silent/i.test(n)), "the silent-delivery outage");
  assert.ok(l.notes.items.some((n) => /three fallback/i.test(n)), "the rotator's three-fallback guard");
  for (const text of [l.notes.title, ...l.notes.items]) {
    // No addresses, ports, auth/dashboard internals, endpoint or model names, or scraping workarounds.
    assert.doesNotMatch(text, /\d+\.\d+\.\d+\.\d+|\bport\b|auth|dashboard|endpoint|password|token gate|DeepSeek|Reddit|Trakt|scrap|Cloudflare/i);
  }
});
