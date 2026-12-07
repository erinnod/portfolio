import NodeCard from "./NodeCard";
import { MORE_PROJECTS, RUN_PROJECTS } from "../../data/projects";
import {
  HAS_MORE, MORE_H, WORLD_H, WORLD_W, moreTop, activeIds, beadAt, contactLit, inWirePath, inWireProgress,
  nodeState, outWirePath, wireProgress, type Camera,
} from "../../lib/timeline";

function Wire({ d, drawn }: { d: string; drawn: number }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--line)" strokeWidth={3} />
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - drawn} />
    </>
  );
}

/**
 * The unfeatured projects, folded into one card under the node column: two offset edges read as a stack of
 * collapsed nodes. It isn't part of the run (no wires, no state); it links down to the More work list.
 */
function MoreCard({ inert }: { inert: boolean }) {
  const n = MORE_PROJECTS.length;
  const names = MORE_PROJECTS.map((p) => p.node?.title ?? p.title).join(" · ");
  return (
    <a
      href="#more-work"
      tabIndex={inert ? -1 : undefined}
      aria-label={`More work: ${n} more ${n === 1 ? "project" : "projects"} below`}
      className="group absolute left-130 w-85 cursor-pointer"
      style={{ top: moreTop(), height: MORE_H }}
    >
      <span aria-hidden="true" className="absolute inset-x-4 -bottom-2 h-full rounded-xl border-2 border-ink/40 bg-paper" />
      <span aria-hidden="true" className="absolute inset-x-2 -bottom-1 h-full rounded-xl border-2 border-ink/70 bg-paper" />
      <span className="relative flex h-full items-center gap-3 rounded-xl border-2 border-ink bg-paper px-3.5 text-ink shadow-[0_10px_24px_-16px_rgba(30,31,36,0.45)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <span aria-hidden="true" className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-[9px] bg-ink px-1.5 text-sm font-extrabold text-paper">
          +{n}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-extrabold leading-tight">More work</span>
          <span className="block truncate text-xs text-muted">{names}</span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-lg font-extrabold">↓</span>
      </span>
    </a>
  );
}

export default function Graph({
  progress,
  cam,
  onSelectNode,
  onSelectContact,
  nodeHref,
  contactHref,
  covered = false,
}: {
  progress: number;
  cam: Camera;
  /** Live run: clicking a node or Contact jumps the scroll to it. */
  onSelectNode?: (index: number) => void;
  onSelectContact?: () => void;
  /** Static run: nodes and Contact link to their sections. */
  nodeHref?: (index: number) => string;
  contactHref?: string;
  /** A panel covers the graph: take its controls out of reach. */
  covered?: boolean;
}) {
  const bead = beadAt(progress);
  const into = inWireProgress(progress);
  const lit = contactLit(progress);
  const active = activeIds(progress);
  const contactClass = `absolute left-255 top-98 h-19 w-60 rounded-xl border-2 px-4.5 py-3.5 text-left transition-[color,background-color,border-color,transform] duration-300 ${
    lit ? "border-signal-ink bg-signal-ink text-paper" : "border-signal bg-paper text-ink"
  } ${onSelectContact || contactHref ? "cursor-pointer hover:-translate-y-0.5" : ""}`;
  const contactBody = (
    <>
      <span className="block text-xs font-bold">Output</span>
      <span className="mt-0.5 block text-xl font-black">Get in touch</span>
    </>
  );
  return (
    // No will-change here: it freezes the layer's raster scale, so the camera zoom would upscale a bitmap and
    // blur the text. Without it the browser re-rasterises at each scale and stays crisp.
    <div
      inert={covered}
      className="absolute left-0 top-0 origin-top-left"
      style={{ width: WORLD_W, height: WORLD_H, transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.scale})` }}
    >
      <svg aria-hidden="true" width={WORLD_W} height={WORLD_H} viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} className="absolute inset-0 overflow-visible">
        {RUN_PROJECTS.map((p, i) => (
          <Wire key={`out-${p.no}`} d={outWirePath(i)} drawn={wireProgress(i, progress)} />
        ))}
        {RUN_PROJECTS.map((p, i) => (
          <Wire key={`in-${p.no}`} d={inWirePath(i)} drawn={into} />
        ))}
      </svg>

      <div aria-hidden="true" className="absolute left-10 top-92.5 h-30 w-70 rounded-[14px] bg-ink px-5 py-4.5 text-paper shadow-[0_18px_40px_-18px_rgba(30,31,36,0.55)]">
        <p className="text-xs font-bold text-line">Trigger</p>
        <p className="mt-1.5 text-[38px] font-black leading-[0.95] tracking-[-0.03em]">Erin Nodland</p>
        <span className="absolute -right-2.25 top-12.75 h-4.5 w-4.5 rounded-full bg-signal" />
        <span className="port-ring absolute -right-2.25 top-12.75 h-4.5 w-4.5 rounded-full border-2 border-signal" />
      </div>

      {RUN_PROJECTS.map((p, i) => (
        <NodeCard
          key={p.no}
          project={p}
          index={i}
          state={nodeState(i, progress)}
          active={active.includes(i)}
          onSelect={onSelectNode ? () => onSelectNode(i) : undefined}
          href={nodeHref?.(i)}
        />
      ))}

      {HAS_MORE && <MoreCard inert={!!nodeHref} />}

      {onSelectContact ? (
        <button type="button" data-contact className={contactClass} onClick={onSelectContact} aria-label="Get in touch">
          {contactBody}
        </button>
      ) : contactHref ? (
        <a data-contact href={contactHref} tabIndex={-1} className={contactClass} aria-label="Get in touch">
          {contactBody}
        </a>
      ) : (
        <div data-contact aria-hidden="true" className={contactClass}>{contactBody}</div>
      )}

      {bead && (
        <span
          aria-hidden="true"
          className="absolute h-4.5 w-4.5 rounded-full bg-signal shadow-[0_4px_10px_-2px_rgba(217,72,31,0.6)]"
          style={{ left: bead.x - 9, top: bead.y - 9 }}
        />
      )}
    </div>
  );
}
