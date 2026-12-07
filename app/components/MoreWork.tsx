"use client";

import { useState, type CSSProperties } from "react";
import { MORE_PROJECTS, STATUS_LABEL, STATUS_TONE } from "../data/projects";
import { StatusMark, TONE_TEXT } from "./run/SceneContent";

const PANEL_ID = "more-work-output";

/**
 * Projects that aren't nodes on the canvas: a list beside one Output panel. Hover, focus or tap picks a row.
 * From md up the panel docks on the right, like the run's inspector. On phones it drops in under the picked
 * row. The one panel sits in the DOM right after the picked row, so Tab and screen readers reach it there too.
 */
export default function MoreWork() {
  const [picked, setPicked] = useState(0);
  if (MORE_PROJECTS.length === 0) return null;
  const p = MORE_PROJECTS[picked];
  const panel = (
    <article
      key="panel"
      id={PANEL_ID}
      aria-labelledby="more-work-output-title"
      className="my-3 rounded-[10px] border-2 border-ink bg-paper p-5 shadow-[0_18px_40px_-24px_rgba(30,31,36,0.45)] sm:p-7 md:col-start-2 md:row-span-full md:my-0"
    >
      <p className="text-xs font-bold text-muted">Output · {p.no}</p>
      <h3 id="more-work-output-title" className="mt-2 text-[clamp(26px,3vw,36px)] font-black leading-[1.02] tracking-[-0.03em] text-balance">
        {p.title}
      </h3>
      <p className="mt-3 inline-flex items-center gap-2.5 text-[15px] font-bold">
        <StatusMark status={p.status} />
        <span className={TONE_TEXT[STATUS_TONE[p.status]]}>{STATUS_LABEL[p.status]}</span>
      </p>
      <p className="mt-1 text-[15px] font-bold text-muted">{p.via}</p>
      <ol aria-label={`${p.title} pipeline`} className="mt-5 flex flex-wrap items-center gap-y-2">
        {p.steps.map((step, j) => (
          <li key={step} className="flex items-center">
            <span className="rounded-lg border-2 border-ink bg-ground px-2.5 py-1.5 text-[13px] font-bold">{step}</span>
            {j < p.steps.length - 1 && <span aria-hidden="true" className="mx-1.5 h-0.5 w-4 bg-signal" />}
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-ink-2 sm:text-base">{p.summary}</p>
      {p.link && (
        <a href={p.link.href} className="mt-5 inline-flex min-h-11 items-center text-[15px] font-extrabold underline-offset-4 hover:text-signal-ink hover:underline">
          {p.link.label} →
        </a>
      )}
    </article>
  );
  return (
    <section id="more-work" aria-labelledby="more-work-title" className="dotted border-t-2 border-ink px-[clamp(20px,5vw,72px)] py-[clamp(48px,8vw,104px)]">
      <div className="mx-auto max-w-6xl">
        <h2 id="more-work-title" className="text-[clamp(36px,5vw,56px)] font-black leading-none tracking-[-0.03em]">
          More work
        </h2>
        {/* md: one auto row per project plus a 1fr row; the panel spans all of them, so a tall panel feeds the
            1fr row instead of spreading the project rows apart. */}
        <div
          style={{ "--rows": MORE_PROJECTS.length } as CSSProperties}
          className="mt-8 grid grid-cols-1 items-start border-t-2 border-ink md:grid-cols-2 md:gap-x-10 md:border-t-0 md:[grid-template-rows:repeat(var(--rows),auto)_1fr]"
        >
          {MORE_PROJECTS.flatMap((q, i) => {
            const on = i === picked;
            const row = (
              <button
                key={q.no}
                type="button"
                aria-current={on ? "true" : undefined}
                aria-controls={PANEL_ID}
                onClick={() => setPicked(i)}
                onFocus={() => setPicked(i)}
                onMouseEnter={() => setPicked(i)}
                className={`flex min-h-16 w-full cursor-pointer items-center gap-4 border-b border-line px-3 py-3 text-left transition-colors md:col-start-1 md:first-of-type:border-t-2 md:first-of-type:border-t-ink ${
                  on ? "bg-paper" : "hover:bg-paper/60"
                }`}
              >
                <span className="w-7 shrink-0 text-[13px] font-bold text-muted">{q.no}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold leading-tight tracking-[-0.01em]">{q.title}</span>
                  <span className="mt-0.5 block truncate text-sm text-muted">{q.via}</span>
                </span>
                <StatusMark status={q.status} />
              </button>
            );
            return on ? [row, panel] : [row];
          })}
        </div>
      </div>
    </section>
  );
}
