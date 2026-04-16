import type { TypeToken } from "@/data/tokens";

interface TypeSpecimenProps {
  token: TypeToken;
}

export default function TypeSpecimen({ token }: TypeSpecimenProps) {
  const sampleText = token.category === "Label" && token.token === "overline"
    ? "SECTION LABEL"
    : "The quick brown fox jumps";

  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-3 border-b border-stroke-minimal">
      <div className="sm:w-32 shrink-0">
        <p className="text-[12px] font-bold text-primary-50">{token.token}</p>
        <p className="text-[11px] font-medium text-text-low">
          {token.size} / {token.weight}
          {token.letterSpacing ? ` / ${token.letterSpacing}` : ""}
        </p>
      </div>
      <p
        className="text-text-high truncate"
        style={{
          fontSize: token.size,
          fontWeight: token.weightNum,
          lineHeight: token.lineHeight || "1.2",
          letterSpacing: token.letterSpacing
            ? token.letterSpacing.replace("%", "").startsWith("+")
              ? `${parseFloat(token.letterSpacing.replace("%", "").replace("+", "")) / 100}em`
              : `${parseFloat(token.letterSpacing.replace("%", "")) / 100}em`
            : undefined,
          textTransform: token.token === "overline" ? "uppercase" : undefined,
        }}
      >
        {sampleText}
      </p>
      <p className="text-[11px] font-medium text-text-low sm:ml-auto shrink-0 hidden sm:block">
        {token.usage}
      </p>
    </div>
  );
}
