export default function ChipShowcase() {
  const chips = [
    { label: "All", active: true },
    { label: "Trending", active: false },
    { label: "For You", active: false },
    { label: "News", active: false },
    { label: "Entertainment", active: false },
  ];

  return (
    <div>
      <p className="text-[12px] font-bold text-text-low mb-3 uppercase tracking-wider">Chips & Tabs</p>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip.label}
            className={`inline-flex items-center h-8 px-4 rounded-shape-pill text-sm font-bold transition-colors cursor-pointer ${
              chip.active
                ? "bg-primary-50 text-white"
                : "bg-surface-ghost text-text-high hover:bg-neutral-40"
            }`}
          >
            {chip.label}
          </span>
        ))}
      </div>
    </div>
  );
}
