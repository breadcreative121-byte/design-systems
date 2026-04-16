import { opacityTokens } from "@/data/tokens";

export default function OpacityScale() {
  return (
    <div className="space-y-3">
      {opacityTokens.map((item) => (
        <div key={item.token} className="flex items-center gap-4">
          <span className="w-24 text-[12px] font-bold text-text-high shrink-0 text-right">
            {item.token}
          </span>
          <div className="flex-1 h-8 bg-neutral-20 rounded-shape-sm overflow-hidden relative">
            <div
              className="h-full bg-neutral-100 rounded-shape-sm"
              style={{ opacity: item.value, width: "100%" }}
            />
          </div>
          <span className="w-10 text-[12px] font-bold text-text-high">{item.value}</span>
          <span className="text-[11px] font-medium text-text-low hidden sm:block">{item.usage}</span>
        </div>
      ))}
    </div>
  );
}
