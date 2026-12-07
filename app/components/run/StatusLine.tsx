import AvailableDot from "../AvailableDot";
import { AVAILABILITY_SHORT } from "../../data/projects";
import { finishOpen, statusLine } from "../../lib/timeline";

export default function StatusLine({ progress }: { progress: number }) {
  const onOrange = finishOpen(progress) > 0.5;
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between sm:items-center gap-3 whitespace-nowrap px-[clamp(16px,3vw,40px)] py-3 sm:py-4 ${
        onOrange ? "text-paper" : "text-ink"
      }`}
    >
      {/* Phones: the availability tag sits under the name; from sm up it follows it on one line. */}
      <span className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-4">
        <span className="text-[15px] font-black tracking-[-0.01em] sm:text-[17px]">erin-nodland.workflow</span>
        <span
          // On the orange finish the line under the headline says the same, and on phones the tag would sit on the
          // Output frame's label: there it steps aside.
          className={`items-center gap-2 rounded-full border-2 px-2.5 py-1 text-xs font-extrabold sm:text-[13px] ${
            onOrange ? "hidden border-paper/60 sm:inline-flex" : "inline-flex border-ink bg-paper"
          }`}
        >
          <AvailableDot onOrange={onOrange} />
          {AVAILABILITY_SHORT}
        </span>
      </span>
      <span className="text-xs font-extrabold sm:text-sm" aria-live="polite">{statusLine(progress)}</span>
    </div>
  );
}
