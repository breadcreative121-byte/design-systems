const items = [
  {
    do: "Use JioType exclusively for all text",
    dont: "Use Inter, Arial, Helvetica, Roboto, or system-ui",
  },
  {
    do: "Use JDS SVG icons via find_icon",
    dont: "Use emoji or third-party icon libraries",
  },
  {
    do: "Apply the correct icon colour token for the surface context",
    dont: "Use main scale stops (e.g. primary-60) as icon colours",
  },
  {
    do: "Use shape-pill (999px) for all buttons and chips",
    dont: "Use sharp corners on interactive elements",
  },
  {
    do: "Use skeleton shimmer for every loading state",
    dont: "Use spinners for loading indicators",
  },
  {
    do: "Run validate_prototype before any dev handoff",
    dont: "Build the voice orb with CSS or coloured divs",
  },
  {
    do: "Keep surfaces flat — no gradients on any UI surface",
    dont: "Use gradients on any UI surface",
  },
  {
    do: "Use current token values from the palette",
    dont: "Use old values: #3535f3, #f7ab20, #1eccb0, #141414",
  },
];

export default function DosAndDonts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Do's */}
      <div className="rounded-shape-md border-2 border-success/30 bg-success/5 p-5">
        <p className="text-sm font-black text-success mb-4 tracking-[-0.03em]">Do</p>
        <ul className="space-y-2.5">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-success mt-0.5 shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="text-sm font-medium text-text-high">{item.do}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Don'ts */}
      <div className="rounded-shape-md border-2 border-error/30 bg-error/5 p-5">
        <p className="text-sm font-black text-error mb-4 tracking-[-0.03em]">Don&apos;t</p>
        <ul className="space-y-2.5">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-error mt-0.5 shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="text-sm font-medium text-text-high">{item.dont}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
