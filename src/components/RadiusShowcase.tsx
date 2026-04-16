import { radiusScale } from "@/data/tokens";

export default function RadiusShowcase() {
  return (
    <div className="flex flex-wrap gap-6">
      {radiusScale.map((item) => (
        <div key={item.token} className="flex flex-col items-center gap-2">
          <div
            className="w-16 h-16 bg-primary-20 border-2 border-primary-50"
            style={{ borderRadius: item.value }}
          />
          <div className="text-center">
            <p className="text-[12px] font-bold text-text-high">{item.token}</p>
            <p className="text-[11px] font-medium text-text-low">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
