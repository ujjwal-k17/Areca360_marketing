import Crosshair from "./Crosshair";

/** Recurring disclosure placed near any data block: figures are illustrative & masked. */
export default function IllustrativeNote({
  tone = "steel",
  className = "",
}: {
  tone?: "steel" | "light";
  className?: string;
}) {
  const color = tone === "light" ? "text-white/50" : "text-steel";
  return (
    <p
      className={`flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-micro ${color} ${className}`}
    >
      <Crosshair size={8} className="shrink-0 text-ember" />
      Figures illustrative &amp; masked
    </p>
  );
}
