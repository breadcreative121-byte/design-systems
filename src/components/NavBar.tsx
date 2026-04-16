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
        </div>
      </div>
    </nav>
  );
}
