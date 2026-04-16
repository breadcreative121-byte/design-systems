import { spacingScale } from "@/data/tokens";

export default function SpacingScale() {
  return (
    <div className="space-y-2">
      {spacingScale.map((item) => (
        <div key={item.token} className="flex items-center gap-4">
          <span className="w-16 text-[12px] font-bold text-text-high shrink-0 text-right">
            {item.token}
          </span>
          <div
            className="h-3 rounded-sm bg-primary-50"
            style={{ width: item.value }}
          />
          <span className="text-[11px] font-medium text-text-low">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
