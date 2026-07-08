/**
 * Coil cross-section — the recurring "steel coil viewed end-on" motif.
 * Concentric hairline rings + a registration crosshair at the eye.
 * Decorative only, so it is hidden from assistive tech.
 */
export default function CoilRing({
  className = "",
  rings = 9,
  spin = false,
}: {
  className?: string;
  rings?: number;
  spin?: boolean;
}) {
  const size = 200;
  const center = size / 2;
  const inner = 14; // radius of the coil "eye"
  const gap = (center - inner - 6) / rings;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      <g className={spin ? "origin-center motion-safe:animate-coil-spin" : ""}>
        {Array.from({ length: rings }).map((_, i) => {
          const r = inner + gap * (i + 1);
          // The outermost couple of rings pick up the indigo accent.
          const isAccent = i >= rings - 2;
          return (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={r}
              stroke={isAccent ? "var(--indigo)" : "var(--hairline)"}
              strokeWidth={isAccent ? 1.25 : 1}
              opacity={isAccent ? 0.9 : 0.55 + (i / rings) * 0.35}
            />
          );
        })}
      </g>
      {/* Coil eye */}
      <circle
        cx={center}
        cy={center}
        r={inner}
        stroke="var(--ink)"
        strokeWidth={1.25}
      />
      {/* Registration crosshair through the eye */}
      <line
        x1={center}
        y1={center - inner - 8}
        x2={center}
        y2={center + inner + 8}
        stroke="var(--ink)"
        strokeWidth={1}
      />
      <line
        x1={center - inner - 8}
        y1={center}
        x2={center + inner + 8}
        y2={center}
        stroke="var(--ink)"
        strokeWidth={1}
      />
      <circle cx={center} cy={center} r={2} fill="var(--ember)" />
    </svg>
  );
}
