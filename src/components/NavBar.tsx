const links = [
  { label: "Colors", href: "#colors" },
  { label: "Typography", href: "#typography" },
  { label: "Spacing", href: "#spacing" },
  { label: "Radius", href: "#radius" },
  { label: "Elevation", href: "#elevation" },
  { label: "Components", href: "#components" },
  { label: "Guidelines", href: "#guidelines" },
];

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stroke-subtle">
      <div className="max-w-[1152px] mx-auto px-4 flex items-center justify-between h-14">
        <a href="#hero" className="text-base font-bold text-primary-50 shrink-0">
          JBIQ Design System
        </a>
        <div className="flex items-center gap-1 overflow-x-auto ml-6 no-scrollbar">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-bold text-text-high/70 hover:text-primary-50 px-3 py-1.5 rounded-shape-pill whitespace-nowrap transition-colors hover:bg-primary-20"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/design-systems/DESIGN.md"
            download="DESIGN.md"
            className="ml-2 inline-flex items-center gap-1.5 text-xs font-bold text-white bg-primary-50 hover:bg-primary-60 px-3 py-1.5 rounded-shape-pill whitespace-nowrap transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
            </svg>
            DESIGN.md
          </a>
        </div>
      </div>
    </nav>
  );
}
