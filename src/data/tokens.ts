// ── Color Scales ──

export interface ColorStep {
  step: string;
  hex: string;
  token: string;
}

export interface ColorScale {
  name: string;
  description: string;
  colors: ColorStep[];
}

export const colorScales: ColorScale[] = [
  {
    name: "Primary",
    description: "Purple — Action & Intent",
    colors: [
      { step: "20", hex: "#f6f3ff", token: "primary-20" },
      { step: "30", hex: "#ede7ff", token: "primary-30" },
      { step: "40", hex: "#e4dbff", token: "primary-40" },
      { step: "50", hex: "#6d17ce", token: "primary-50" },
      { step: "60", hex: "#310064", token: "primary-60" },
      { step: "70", hex: "#13002d", token: "primary-70" },
    ],
  },
  {
    name: "Secondary",
    description: "Green-Teal — Value & Success",
    colors: [
      { step: "20", hex: "#ddfef2", token: "secondary-20" },
      { step: "30", hex: "#c0fae6", token: "secondary-30" },
      { step: "40", hex: "#a6f4db", token: "secondary-40" },
      { step: "50", hex: "#00ad8b", token: "secondary-50" },
      { step: "60", hex: "#014c3b", token: "secondary-60" },
      { step: "70", hex: "#05100c", token: "secondary-70" },
    ],
  },
  {
    name: "Sparkle",
    description: "Blue — AI & Contextual",
    colors: [
      { step: "20", hex: "#ecf7ff", token: "sparkle-20" },
      { step: "30", hex: "#d8effe", token: "sparkle-30" },
      { step: "40", hex: "#c4e7ff", token: "sparkle-40" },
      { step: "50", hex: "#0078ad", token: "sparkle-50" },
      { step: "60", hex: "#004566", token: "sparkle-60" },
      { step: "70", hex: "#000f1a", token: "sparkle-70" },
    ],
  },
  {
    name: "Neutral",
    description: "Surface & Text Foundation",
    colors: [
      { step: "White", hex: "#ffffff", token: "neutral-white" },
      { step: "20", hex: "#f5f5f5", token: "neutral-20" },
      { step: "30", hex: "#eeeeef", token: "neutral-30" },
      { step: "40", hex: "#e3e3e4", token: "neutral-40" },
      { step: "70", hex: "#3c4047", token: "neutral-70" },
      { step: "100", hex: "#0c0d10", token: "neutral-100" },
    ],
  },
];

// ── Icon Color Tokens ──

export interface IconColorGroup {
  scale: string;
  colors: { name: string; hex: string; token: string; usage: string }[];
}

export const iconColorTokens: IconColorGroup[] = [
  {
    scale: "Primary",
    colors: [
      { name: "Light", hex: "#9c65fe", token: "icon-primary-light", usage: "On light primary-tinted surfaces" },
      { name: "Default", hex: "#6d17ce", token: "icon-primary-default", usage: "On white / surface-default" },
      { name: "Dark", hex: "#3f007f", token: "icon-primary-dark", usage: "On mid-dark primary surfaces" },
      { name: "Darkest", hex: "#22004a", token: "icon-primary-darkest", usage: "On bold / dark primary surfaces" },
    ],
  },
  {
    scale: "Secondary",
    colors: [
      { name: "Light", hex: "#028c70", token: "icon-secondary-light", usage: "On light secondary-tinted surfaces" },
      { name: "Default", hex: "#028c70", token: "icon-secondary-default", usage: "Default in secondary contexts" },
      { name: "Dark", hex: "#015947", token: "icon-secondary-dark", usage: "On mid-dark secondary surfaces" },
      { name: "Darkest", hex: "#072019", token: "icon-secondary-darkest", usage: "On bold / dark secondary surfaces" },
    ],
  },
  {
    scale: "Sparkle",
    colors: [
      { name: "Light", hex: "#3596cc", token: "icon-sparkle-light", usage: "On light sparkle-tinted surfaces" },
      { name: "Default", hex: "#0078ad", token: "icon-sparkle-default", usage: "Default in AI / sparkle contexts" },
      { name: "Dark", hex: "#004566", token: "icon-sparkle-dark", usage: "On mid-dark sparkle surfaces" },
      { name: "On Bold", hex: "#002a40", token: "icon-sparkle-on-bold", usage: "On bold sparkle surfaces" },
      { name: "Darkest", hex: "#013752", token: "icon-sparkle-darkest", usage: "On darkest sparkle surfaces" },
    ],
  },
  {
    scale: "Neutral",
    colors: [
      { name: "Light", hex: "#9c65fe", token: "icon-neutral-light", usage: "On light neutral surfaces" },
      { name: "Default", hex: "#6d17ce", token: "icon-neutral-default", usage: "On neutral / white surfaces" },
      { name: "Dark", hex: "#3f007f", token: "icon-neutral-dark", usage: "On mid-dark neutral surfaces" },
      { name: "Darkest", hex: "#22004a", token: "icon-neutral-darkest", usage: "On dark neutral or bold surfaces" },
    ],
  },
];

// ── Semantic Colors ──

export const semanticColors = [
  { name: "Error", hex: "#fa2f40", token: "error" },
  { name: "Warning", hex: "#f06d0f", token: "warning" },
  { name: "Success", hex: "#25ab21", token: "success" },
];

// ── Surface Tokens ──

export const surfaceTokens = [
  { name: "Default", hex: "#ffffff", token: "surface-default", desc: "Primary screen background" },
  { name: "Ghost", hex: "#eeeeef", token: "surface-ghost", desc: "Input fields, ghost buttons" },
  { name: "Ghost Icon", hex: "#ede7ff", token: "surface-ghost-icon", desc: "Icon container backgrounds" },
  { name: "Bold", hex: "#6d17ce", token: "surface-bold", desc: "High-contrast sections" },
  { name: "Minimal", hex: "#f5f5f5", token: "surface-minimal", desc: "Subtle background separation" },
  { name: "Moderate", hex: "#e3e3e4", token: "surface-moderate", desc: "Dividers, separators" },
];

// ── Text Tokens ──

export const textTokens = [
  { name: "High", value: "#0c0d10", token: "text-high", desc: "Primary body text" },
  { name: "Low", value: "rgba(12,13,16,0.65)", token: "text-low", desc: "Secondary text" },
  { name: "Disabled", value: "rgba(12,13,16,0.38)", token: "text-disabled", desc: "Placeholder, inactive" },
  { name: "On Bold", value: "#ffffff", token: "text-on-bold", desc: "Text on bold surfaces" },
];

// ── Stroke Tokens ──

export const strokeTokens = [
  { name: "Subtle", value: "rgba(12,13,16,0.12)", token: "stroke-subtle", desc: "Borders, dividers" },
  { name: "Minimal", value: "rgba(12,13,16,0.08)", token: "stroke-minimal", desc: "Hairline separators" },
];

// ── Typography Scale ──

export interface TypeToken {
  token: string;
  size: string;
  weight: string;
  weightNum: number;
  lineHeight?: string;
  letterSpacing?: string;
  usage: string;
  category: string;
}

export const typeScale: TypeToken[] = [
  // Display
  { token: "display-l", size: "52px", weight: "Black", weightNum: 900, letterSpacing: "-3%", usage: "Hero headlines", category: "Display" },
  { token: "display-m", size: "44px", weight: "Black", weightNum: 900, letterSpacing: "-3%", usage: "Section hero text", category: "Display" },
  { token: "display-s", size: "36px", weight: "Black", weightNum: 900, letterSpacing: "-3%", usage: "Large feature titles", category: "Display" },
  // Headline
  { token: "headline-l", size: "32px", weight: "Black", weightNum: 900, letterSpacing: "-3%", usage: "Screen titles", category: "Headline" },
  { token: "headline-m", size: "28px", weight: "Black", weightNum: 900, letterSpacing: "-3%", usage: "Section headings", category: "Headline" },
  { token: "headline-s", size: "24px", weight: "Black", weightNum: 900, letterSpacing: "-3%", usage: "Card headings", category: "Headline" },
  { token: "headline-xs", size: "22px", weight: "Black", weightNum: 900, usage: "Sub-section titles", category: "Headline" },
  { token: "headline-2xs", size: "20px", weight: "Black", weightNum: 900, usage: "List headings", category: "Headline" },
  { token: "headline-3xs", size: "18px", weight: "Black", weightNum: 900, usage: "Compact headings", category: "Headline" },
  // Title
  { token: "title-l", size: "20px", weight: "Bold", weightNum: 700, usage: "Widget headers", category: "Title" },
  { token: "title-m", size: "18px", weight: "Bold", weightNum: 700, usage: "Card titles", category: "Title" },
  { token: "title-s", size: "16px", weight: "Bold", weightNum: 700, usage: "Compact card titles", category: "Title" },
  { token: "title-2xs", size: "14px", weight: "Bold", weightNum: 700, usage: "Tight list titles", category: "Title" },
  // Body
  { token: "body-2xl", size: "20px", weight: "Medium", weightNum: 500, lineHeight: "1.5", letterSpacing: "-0.5%", usage: "Lead / intro body", category: "Body" },
  { token: "body-l", size: "16px", weight: "Medium", weightNum: 500, lineHeight: "1.5", letterSpacing: "-0.5%", usage: "Standard body copy", category: "Body" },
  { token: "body-m", size: "15px", weight: "Medium", weightNum: 500, lineHeight: "1.5", usage: "Default body, chat bubbles", category: "Body" },
  { token: "body-s", size: "14px", weight: "Medium", weightNum: 500, lineHeight: "1.5", usage: "Secondary body", category: "Body" },
  { token: "body-xs", size: "13px", weight: "Medium", weightNum: 500, lineHeight: "1.4", usage: "Dense body, metadata", category: "Body" },
  { token: "body-2xs", size: "12px", weight: "Medium", weightNum: 500, letterSpacing: "+0.5%", usage: "Timestamps, small labels", category: "Body" },
  // Label
  { token: "label-l", size: "14px", weight: "Bold", weightNum: 700, usage: "Chip labels, tags", category: "Label" },
  { token: "label-s", size: "12px", weight: "Bold", weightNum: 700, usage: "Badges", category: "Label" },
  { token: "button", size: "14px", weight: "Bold", weightNum: 700, usage: "All button text", category: "Label" },
  { token: "overline", size: "10px", weight: "Bold", weightNum: 700, letterSpacing: "+0.5%", usage: "UPPERCASE section signpost labels", category: "Label" },
];

// ── Spacing Scale ──

export const spacingScale = [
  { token: "4xs", value: "2px" },
  { token: "3xs", value: "4px" },
  { token: "2xs", value: "6px" },
  { token: "xs", value: "8px" },
  { token: "s", value: "12px" },
  { token: "base", value: "14px" },
  { token: "m", value: "16px" },
  { token: "l", value: "20px" },
  { token: "xl", value: "24px" },
  { token: "2xl", value: "32px" },
  { token: "3xl", value: "40px" },
  { token: "4xl", value: "48px" },
  { token: "huge", value: "64px" },
  { token: "massive", value: "80px" },
];

// ── Border Radius Scale ──

export const radiusScale = [
  { token: "shape-xs", value: "4px", usage: "Tags, indicators" },
  { token: "shape-sm", value: "8px", usage: "Images, compact cards" },
  { token: "shape-md", value: "12px", usage: "Standard card" },
  { token: "shape-lg", value: "16px", usage: "Large cards, sheets" },
  { token: "shape-xl", value: "24px", usage: "Bottom sheets" },
  { token: "shape-4xl", value: "23px", usage: "Chat input pill" },
  { token: "shape-pill", value: "999px", usage: "Buttons, chips" },
];

// ── Elevation Levels ──

export const elevationLevels = [
  { level: 0, name: "Flat", treatment: "No shadow", usage: "Base screens" },
  { level: 1, name: "Surface", treatment: "surface-ghost on surface-default", usage: "Input areas, secondary cards" },
  { level: 2, name: "Elevated", treatment: "Low-opacity drop shadow", usage: "Floating cards, tooltips" },
  { level: 3, name: "Overlay", treatment: "surface-default + overlay backdrop", usage: "Bottom sheets, dialogs" },
  { level: 4, name: "Bold", treatment: "surface-bold (#6d17ce)", usage: "High-contrast feature moments" },
];

// ── Opacity Tokens ──

export const opacityTokens = [
  { token: "disabled", value: 0.38, usage: "All disabled states" },
  { token: "text-low", value: 0.65, usage: "Secondary text" },
  { token: "overlay-tint", value: 0.40, usage: "Scrim behind modals" },
  { token: "overlay-blur", value: 0.80, usage: "Frosted glass overlays" },
];

// ── Utility ──

export function getTextColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance > 0.4 ? "#0c0d10" : "#ffffff";
}
