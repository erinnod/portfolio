import { test } from "node:test";
import assert from "node:assert/strict";
import { MORE_PROJECTS, PROJECTS, RUN_PROJECTS, STATUS_TONE } from "./projects.ts";
import { SCENES, statusLine, OVER } from "../lib/timeline.ts";

test("five projects numbered 01–05", () => {
  assert.deepEqual(PROJECTS.map((p) => p.no), ["01", "02", "03", "04", "05"]);
});

test("only built work is on the canvas: the RAG assistant and multi-agent outreach are still on Erin's todo list", () => {
  for (const p of PROJECTS) assert.doesNotMatch(`${p.title} ${p.summary}`, /RAG|outreach|multi-agent/i, p.title);
});

test("every featured project is one node in one scene; the rest are listed under More work", () => {
  assert.deepEqual([...SCENES.flat()].sort(), RUN_PROJECTS.map((_, i) => i));
  assert.deepEqual(RUN_PROJECTS.map((p) => p.no), ["01", "02", "03", "04"]);
  assert.deepEqual(MORE_PROJECTS.map((p) => p.no), ["05"]);
});

test("the status line names each node by its own number", () => {
  assert.equal(statusLine(OVER), `Executing node ${RUN_PROJECTS[0].no}`);
});

test("the canvas holds at most seven slots, the More work card included (an eighth runs off the 860-high world)", () => {
  const slots = RUN_PROJECTS.length + (MORE_PROJECTS.length > 0 ? 1 : 0);
  assert.ok(slots <= 7, `${RUN_PROJECTS.length} featured + More work card`);
});

test("statuses match PRODUCT.md as of 2026-10-22", () => {
  const byTitle = Object.fromEntries(PROJECTS.map((p) => [p.title, p.status]));
  assert.equal(byTitle["Figma → spec agent"], "shipped");
  assert.equal(byTitle["Shopify product automation"], "live");
  assert.equal(byTitle["Life-OS"], "running");
  assert.equal(byTitle["ASP.NET → Hono migration"], "shipped");
  assert.equal(byTitle["Bench: eBay deal finder"], "running");
});

test("only public repos are linked (both old links were private and 404ed; bench was made public 2026-10-22)", () => {
  assert.deepEqual(PROJECTS.flatMap((p) => (p.link ? [p.link.href] : [])), ["https://github.com/erinnod/bench"]);
});

test("Bench leads with the agent loop and keeps the setup off the page", () => {
  const b = PROJECTS.find((p) => p.no === "05")!;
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
  assert.match(l.summary, /18 scheduled jobs/);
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
