import { getTextColor } from "@/data/tokens";

interface ColorSwatchProps {
  hex: string;
  token: string;
  step: string;
  isDefault?: boolean;
}

export default function ColorSwatch({ hex, token, step, isDefault }: ColorSwatchProps) {
  const textColor = hex.startsWith("#") ? getTextColor(hex) : "#0c0d10";

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`w-full aspect-square rounded-shape-sm relative ${
          isDefault ? "ring-2 ring-primary-50 ring-offset-2" : ""
        } ${hex === "#ffffff" ? "border border-stroke-subtle" : ""}`}
        style={{ backgroundColor: hex }}
      >
        <span
          className="absolute bottom-1.5 left-2 text-[10px] font-bold"
          style={{ color: textColor }}
        >
          {step}
        </span>
      </div>
      <div>
        <p className="text-[11px] font-bold text-text-high uppercase">{hex}</p>
        <p className="text-[10px] font-medium text-text-low">{token}</p>
      </div>
    </div>
  );
}
