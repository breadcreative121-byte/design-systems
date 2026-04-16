import type { ColorScale } from "@/data/tokens";
import ColorSwatch from "./ColorSwatch";

interface ColorScaleRowProps {
  scale: ColorScale;
  defaultStep?: string;
}

export default function ColorScaleRow({ scale, defaultStep = "50" }: ColorScaleRowProps) {
  return (
    <div className="mb-8">
      <div className="mb-3">
        <h3 className="text-base font-bold text-text-high">{scale.name}</h3>
        <p className="text-xs font-medium text-text-low">{scale.description}</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {scale.colors.map((color) => (
          <ColorSwatch
            key={color.token}
            hex={color.hex}
            token={color.token}
            step={color.step}
            isDefault={color.step === defaultStep}
          />
        ))}
      </div>
    </div>
  );
}
