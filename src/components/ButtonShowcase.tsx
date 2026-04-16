export default function ButtonShowcase() {
  return (
    <div className="space-y-8">
      {/* Primary */}
      <div>
        <p className="text-[12px] font-bold text-text-low mb-3 uppercase tracking-wider">Primary Pill</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="h-11 px-6 rounded-shape-pill bg-primary-50 text-white text-sm font-bold transition-colors hover:bg-primary-60">
            Primary Button
          </button>
          <button className="h-11 px-6 rounded-shape-pill bg-primary-50 text-white text-sm font-bold opacity-[0.38] cursor-not-allowed">
            Disabled
          </button>
        </div>
      </div>

      {/* Secondary */}
      <div>
        <p className="text-[12px] font-bold text-text-low mb-3 uppercase tracking-wider">Secondary Pill</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="h-11 px-6 rounded-shape-pill bg-surface-ghost text-text-high text-sm font-bold transition-colors hover:bg-neutral-40">
            Secondary Button
          </button>
        </div>
      </div>

      {/* Ghost */}
      <div>
        <p className="text-[12px] font-bold text-text-low mb-3 uppercase tracking-wider">Ghost Pill</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="h-11 px-6 rounded-shape-pill bg-transparent border border-stroke-subtle text-primary-50 text-sm font-bold transition-colors hover:bg-primary-20">
            Ghost Button
          </button>
        </div>
      </div>

      {/* Icon Buttons */}
      <div>
        <p className="text-[12px] font-bold text-text-low mb-3 uppercase tracking-wider">Icon Buttons</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-surface-ghost flex items-center justify-center transition-colors hover:bg-neutral-40">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#6d17ce" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full bg-surface-ghost-icon flex items-center justify-center transition-colors hover:bg-primary-40">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#6d17ce" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
