/** A redaction bar — stands in for any customer name / masked figure. Never a fake name. */
export default function Redaction({
  width = "5rem",
  label = "redacted",
  tone = "dark",
}: {
  width?: string;
  label?: string;
  tone?: "dark" | "light";
}) {
  const bg = tone === "light" ? "bg-white/25" : "bg-ink/85";
  return (
    <span
      className={`inline-flex select-none items-center justify-center rounded-[1px] px-1.5 align-middle ${bg}`}
      style={{ width, minHeight: "1.05em" }}
      role="img"
      aria-label={label}
      title={label}
    >
      <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-paper/70">
        ▪▪▪▪
      </span>
    </span>
  );
}
