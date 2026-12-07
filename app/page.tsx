import RunStage from "./components/run/RunStage";
import MoreWork from "./components/MoreWork";
import CopyEmailLink from "./components/CopyEmailLink";
import { GITHUB, LINKEDIN } from "./data/projects";

const FOOT_LINK = "inline-flex min-h-11 cursor-pointer items-center hover:text-signal-ink";

export default function Home() {
  return (
    <main>
      <RunStage />
      <MoreWork />
      {/* The page used to end on the Get in touch node; with More work below it, the way to reach Erin closes the page too. */}
      <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-2 border-ink px-[clamp(20px,5vw,72px)] py-8 text-sm font-bold">
        <nav aria-label="Contact" className="flex flex-wrap items-center gap-x-6">
          <a href={LINKEDIN} className={FOOT_LINK}>LinkedIn</a>
          <a href={GITHUB} className={FOOT_LINK}>GitHub</a>
          <CopyEmailLink className={`${FOOT_LINK} text-left`} />
        </nav>
        <span className="text-muted">© 2026 Erin Nodland</span>
      </footer>
    </main>
  );
}
