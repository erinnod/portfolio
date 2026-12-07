# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, recruiters and technical leads filling AI Automation Specialist / AI engineer roles. They arrive from a CV, LinkedIn or a job application, skim fast (often under a minute), and are deciding whether Erin is worth an interview. Secondary: engineers on the hiring panel who check the work is real (screenshots, the redrawn workflow, the GitHub profile).

## Product Purpose

Erin Nodland's personal portfolio. It exists to turn a skim into an interview for AI automation roles. Success = a hiring manager leaves convinced Erin ships real AI systems, and contacts her (LinkedIn or email).

## Positioning

Erin ships real AI systems, not demos: an autonomous bug-fix agent live on two Shoothill products, a hosted security-testing service, a migration toolkit that moved a production CRM, a cited-research agent platform, and a personal AI OS in daily use. The claim is "in production and in use", which a tutorial-driven portfolio cannot truthfully copy.

## Operating Context

- Visitors come from a CV link, LinkedIn profile or job application, mostly on desktop, often on a phone first.
- Deployed on Vercel from `main` (erinnod/portfolio); live at portfolio-two-xi-95.vercel.app. Custom domain undecided.
- Erin is an AI Engineer at Shoothill (UK) (title updated 2026-12-07; previously Software Developer).

## Capabilities and Constraints

- Single-page site: hero, about, projects, contact. LinkedIn and GitHub (github.com/erinnod) links, and a click-to-copy email shown scraper-resistant as "noderin1 [at] gmail (dot) com" (the real address is only assembled on click); CV download deliberately not offered.
- Next.js 16 (App Router), React 19, Tailwind v4; motion is hand-rolled from scroll progress (no animation library). Next 16 has breaking changes: consult `node_modules/next/dist/docs/` before editing.
- Project copy is sourced from Erin's career-evidence inventory (life-OS vault `Work/portfolio.md`); keep in sync.

## Evidence on Hand

Real projects and their verified status (as of 2026-12-07; source: life-OS vault `Work/portfolio.md` and `Work/Projects/*`):

- **Figma → spec agent** — shipped. Figma link in, two HTML reports (client + developer) out in under two minutes. Screenshots: `public/project-figma-agent*.png`.
- **Shopify product automation** — shipped: built and delivered for a Shoothill client, who no longer uses it (vault, 2026-10-05), so never "live". 25-node n8n workflow: Drive → crop/background → LLM-written titles & descriptions → Shopify (model provider deliberately unnamed on the site). Shown as a vector redraw of the 25-node workflow; the original screenshot is not shipped (it shows the server IP and the client's store).
- **Not on the site (Erin, 2026-10-01):** a RAG assistant and a multi-agent outreach pipeline are on the todo list, not built. Add them only once they exist and their repos are public.
- **ASP.NET → Hono migration toolkit** — shipped (Erin's write-up, 2026-10-01). Strangler-fig migration of a legacy ASP.NET + SQL Server backend onto Hono on Cloudflare Workers, one endpoint at a time, with byte-for-byte response contracts. Built migrating a production line-of-business CRM: 200+ endpoints (the method itself isn't bounded by endpoint count), 130+ tables (537 stored procedures, 46 views), dual-valid JWTs, guarded and verified data CLIs (introspect → schema → dump → reset → verify), Vitest in real `workerd` against Neon branches, a .NET behaviour-compatibility layer, Azure Blob → R2, HangFire → Queues, a rehearsed cutover runbook. D1 first, moved to Postgres (Neon) on evidence. Packaged as a reusable agent skill (`migrating-aspnet-to-hono`). Client not named. Replaces the earlier crawl/plan "migration agent" description.
- **Life-OS** — running (daily since May 2026). Personal AI OS on a Raspberry Pi 5: Hermes Agent, a 245-note Obsidian vault, 28 scheduled jobs, five specialist agents (figures 2026-12-07; still running, confirmed by Erin), one 06:00 Telegram brief. The morning brief is part of it, not a separate project. Public copy keeps to engineering facts; nothing personal from the vault.

- **AI factory** — live. Designed and built entirely by Erin in 16 days (first commit 16 Nov 2026; 95 of 99 factory commits). One click (or, with no click, a vulnerable package or failed release build) sends a ticket/task to a Claude Code agent: failing test first, root-cause fix, independent blast-radius review, semgrep scan on the diff, self-review, push to development only. First 12 days (20 Nov–1 Dec): 12 jobs on 10 tasks in 3 repositories and 3 stacks; a Rust security fix; a critical TanStack Start XSS patch; 3 release builds unblocked; 8 of 10 tasks reached Ready To Test at the first click; median ~28 min task to ready-to-test (includes time before the click); no fix reopened; self-review caught its own defect in 3 of 6 checked runs. Not measured: cost per job, time saved. Never name Ontarget or the client app (Aquaforce) on the site. Source: vault AI factory guide.
- **Sentinel** — live since 2026-11-12, sign-in only (no URL on the site). Hosted security testing: 84 code checks and 38 live checks in 11 packs; eval over 275 code test apps and 89 live test sites, all 11,951 code and 1,808 live scored results match (the guide says not to present this as precision/recall). AI advisory only; "blocked" never "passed". Built solo by Erin (confirmed 2026-12-07).
- **AgentResearch** — live, open to anyone. Agents gather, review and write cited reports over web sources and the user's own documents, with per-user permissions and live-checked citations. Erin wrote 276 of ~390 commits. Avoid the words "RAG"/"multi-agent" in copy (a test keeps the unbuilt RAG assistant and outreach off the page).
- **Talus** — live on the App Store (iOS). Offline-first bouldering log, built solo. Not AI; More work only.
- **Bench** — running (as of late Oct 2026). Repo private again (404 logged out, 2026-12-07), so not linked.
- **Public write-up repos** (load logged out, 2026-12-07): aspnet-to-hono, figma-spec-agent, life-os-agent, talus-app.

Absent, and not to be fabricated: testimonials, client names beyond "a Shoothill client", metrics beyond those above, demo videos, a live demo URL for any project.

## Product Principles

1. Proof over adjectives: every claim points at a shipped thing, a screenshot or a repo.
2. Status is honest and scannable: shipped vs in progress vs paused is unmistakable at a glance.
3. The skim path works: a 30-second visit still lands "ships real systems" and a way to reach her.
4. The work leads; the site recedes behind it.

## Accessibility & Inclusion

No product-specific requirement established beyond WCAG 2.1 AA; honour `prefers-reduced-motion` for all animation.
