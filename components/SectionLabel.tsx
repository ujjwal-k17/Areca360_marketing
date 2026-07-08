import Crosshair from "./Crosshair";

/**
 * Small mono section label with an "NN / TT" index.
 * The index is real structure: these sections read as an ordered spec sheet.
 */
export default function SectionLabel({
  index,
  total = "06",
  children,
  tone = "steel",
}: {
  index: string;
  total?: string;
  children: React.ReactNode;
  tone?: "steel" | "light";
}) {
  const color = tone === "light" ? "text-white/60" : "text-steel";
  return (
    <div className={`flex items-center gap-3 ${color}`}>
      <Crosshair size={10} className="shrink-0" />
      <span className="font-mono text-[0.6875rem] leading-none tracking-micro">
        <span className={tone === "light" ? "text-white" : "text-ink"}>
          {index}
        </span>{" "}
        / {total}
      </span>
      <span
        className={`h-px w-6 ${tone === "light" ? "bg-white/25" : "bg-hairline"}`}
        aria-hidden="true"
      />
      <span className="font-mono text-[0.6875rem] leading-none tracking-micro uppercase">
        {children}
      </span>
    </div>
  );
}
