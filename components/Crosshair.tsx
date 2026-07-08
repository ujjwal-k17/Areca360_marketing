/** Tiny registration-mark / crosshair accent used to punctuate corners and labels. */
export default function Crosshair({
  className = "",
  size = 10,
}: {
  className?: string;
  size?: number;
}) {
  const c = size / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      <line x1={c} y1={0} x2={c} y2={size} stroke="currentColor" strokeWidth={1} />
      <line x1={0} y1={c} x2={size} y2={c} stroke="currentColor" strokeWidth={1} />
    </svg>
  );
}
