/** The green "open to a chat" dot. On the orange finish field the status green is too dark, so it lightens there. */
export default function AvailableDot({ onOrange = false }: { onOrange?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`h-2.5 w-2.5 shrink-0 rounded-full ${onOrange ? "bg-[#7fe0a6] shadow-[0_0_0_3px_rgba(127,224,166,0.3)]" : "bg-ok shadow-[0_0_0_3px_var(--ok-tint)]"}`}
    />
  );
}
