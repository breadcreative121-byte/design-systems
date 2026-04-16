import { elevationLevels } from "@/data/tokens";

export default function ElevationShowcase() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
      {elevationLevels.map((item) => {
        const isBold = item.level === 4;
        return (
          <div
            key={item.level}
            className={`rounded-shape-md p-4 flex flex-col justify-between min-h-[120px] ${
              isBold
                ? "bg-surface-bold text-text-on-bold"
                : item.level === 1
                  ? "bg-surface-ghost"
                  : "bg-white"
            }`}
            style={{
              boxShadow:
                item.level === 0
                  ? "none"
                  : item.level === 1
                    ? "none"
                    : item.level === 2
                      ? "0 2px 8px rgba(0,0,0,0.08)"
                      : item.level === 3
                        ? "0 4px 16px rgba(0,0,0,0.1)"
                        : "none",
            }}
          >
            <div>
              <p className={`text-[12px] font-bold ${isBold ? "text-white/70" : "text-text-low"}`}>
                Level {item.level}
              </p>
              <p className={`text-base font-bold mt-1 ${isBold ? "text-white" : "text-text-high"}`}>
                {item.name}
              </p>
            </div>
            <p className={`text-[11px] font-medium mt-2 ${isBold ? "text-white/70" : "text-text-low"}`}>
              {item.usage}
            </p>
          </div>
        );
      })}
    </div>
  );
}
