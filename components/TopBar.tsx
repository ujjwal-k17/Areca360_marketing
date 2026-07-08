import Crosshair from "./Crosshair";

const NAV = [
  { label: "Layer", href: "#layer" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Proof", href: "#proof" },
  { label: "Platform", href: "#platform" },
];

export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/85 backdrop-blur-md">
      <div className="shell flex h-12 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <Crosshair size={11} className="shrink-0 text-ember" />
          <span className="microlabel truncate">
            India-built · AI-native ERP for steel
          </span>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[0.6875rem] uppercase tracking-micro text-steel transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://360.arecasteel.com"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 border border-ink bg-ink px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-micro text-paper transition-colors hover:bg-indigo hover:border-indigo"
        >
          <span className="hidden sm:inline">See it live</span>
          <span className="sm:hidden">Live</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
          <span className="hidden text-paper/70 lg:inline">360.arecasteel.com</span>
        </a>
      </div>
    </header>
  );
}
