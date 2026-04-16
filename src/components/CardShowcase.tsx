export default function CardShowcase() {
  return (
    <div>
      <p className="text-[12px] font-bold text-text-low mb-3 uppercase tracking-wider">Cards</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Standard Card */}
        <div className="rounded-shape-md border border-stroke-subtle bg-white overflow-hidden">
          <div className="h-32 bg-primary-20 flex items-center justify-center">
            <span className="text-sm font-medium text-primary-50">Image Placeholder</span>
          </div>
          <div className="p-4">
            <h4 className="text-base font-bold text-text-high">Card Title</h4>
            <p className="text-sm font-medium text-text-low mt-1 leading-relaxed">
              Supporting text that provides additional context about this card.
            </p>
            <button className="mt-3 h-9 px-4 rounded-shape-pill bg-primary-50 text-white text-xs font-bold">
              Action
            </button>
          </div>
        </div>

        {/* Ghost Card */}
        <div className="rounded-shape-md bg-surface-ghost p-4">
          <div className="w-10 h-10 rounded-full bg-surface-ghost-icon flex items-center justify-center mb-3">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#6d17ce" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h4 className="text-base font-bold text-text-high">Feature Card</h4>
          <p className="text-sm font-medium text-text-low mt-1 leading-relaxed">
            A card on a ghost surface with an icon container.
          </p>
        </div>

        {/* Bold Card */}
        <div className="rounded-shape-md bg-surface-bold p-4 flex flex-col justify-between min-h-[200px]">
          <div>
            <p className="text-xs font-bold text-white/70">FEATURED</p>
            <h4 className="text-xl font-black text-white mt-1 tracking-[-0.03em]">Bold Surface</h4>
          </div>
          <p className="text-sm font-medium text-white/80 leading-relaxed">
            High-contrast card using surface-bold for emphasis.
          </p>
        </div>
      </div>
    </div>
  );
}
