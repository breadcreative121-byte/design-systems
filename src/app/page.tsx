import NavBar from "@/components/NavBar";
import SectionHeading from "@/components/SectionHeading";
import ColorScaleRow from "@/components/ColorScaleRow";
import ColorSwatch from "@/components/ColorSwatch";
import TypeSpecimen from "@/components/TypeSpecimen";
import SpacingScale from "@/components/SpacingScale";
import RadiusShowcase from "@/components/RadiusShowcase";
import ElevationShowcase from "@/components/ElevationShowcase";
import OpacityScale from "@/components/OpacityScale";
import ButtonShowcase from "@/components/ButtonShowcase";
import ChipShowcase from "@/components/ChipShowcase";
import CardShowcase from "@/components/CardShowcase";
import DosAndDonts from "@/components/DosAndDonts";
import {
  colorScales,
  iconColorTokens,
  semanticColors,
  surfaceTokens,
  textTokens,
  strokeTokens,
  typeScale,
  opacityTokens,
  getTextColor,
} from "@/data/tokens";

export default function Home() {
  const typeCategories = ["Display", "Headline", "Title", "Body", "Label"];

  return (
    <>
      <NavBar />

      {/* ── Hero ── */}
      <section id="hero" className="bg-surface-bold py-16 sm:py-24">
        <div className="max-w-[1152px] mx-auto px-4">
          <p className="text-xs font-bold text-white/60 uppercase tracking-wider mb-3">
            Design System v1.0
          </p>
          <h1 className="text-[44px] sm:text-[52px] font-black text-white tracking-[-0.03em] leading-[1.05]">
            JBIQ Design System
          </h1>
          <p className="mt-4 text-base sm:text-lg font-medium text-white/80 max-w-[576px] leading-relaxed">
            Visual language for a voice-first AI assistant. Calm, intelligent, and approachable
            &mdash; built on a deep purple primary with spacious, considered layout.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center h-8 px-4 rounded-shape-pill bg-white/15 text-white text-xs font-bold">
              JioType Variable Font
            </span>
            <span className="inline-flex items-center h-8 px-4 rounded-shape-pill bg-white/15 text-white text-xs font-bold">
              1,281+ JDS Icons
            </span>
            <span className="inline-flex items-center h-8 px-4 rounded-shape-pill bg-white/15 text-white text-xs font-bold">
              Light Mode Default
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-[1152px] mx-auto px-4">
        {/* ── Colors ── */}
        <section className="py-12 sm:py-16">
          <SectionHeading
            id="colors"
            title="Color Palette"
            description="Three semantic colour scales — Primary (purple), Secondary (green-teal), and Sparkle (blue) — each with a dedicated icon colour ramp."
          />

          {colorScales.map((scale) => (
            <ColorScaleRow key={scale.name} scale={scale} />
          ))}

          {/* Icon Colors */}
          <div className="mt-10">
            <h3 className="text-lg font-black text-text-high tracking-[-0.03em] mb-4">
              Icon Color Tokens
            </h3>
            <p className="text-sm font-medium text-text-low mb-6">
              Icon colours are independently specified — not derived from the main scale stops.
            </p>
            {iconColorTokens.map((group) => (
              <div key={group.scale} className="mb-6">
                <p className="text-xs font-bold text-text-low uppercase tracking-wider mb-2">
                  {group.scale}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                  {group.colors.map((ic) => (
                    <div key={ic.token} className="flex items-center gap-3 bg-surface-minimal rounded-shape-sm p-2.5">
                      <div
                        className="w-8 h-8 rounded-full shrink-0"
                        style={{ backgroundColor: ic.hex }}
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-text-high truncate">{ic.token}</p>
                        <p className="text-[10px] font-medium text-text-low uppercase">{ic.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Semantic */}
          <div className="mt-10">
            <h3 className="text-lg font-black text-text-high tracking-[-0.03em] mb-4">
              Semantic Colors
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {semanticColors.map((c) => (
                <ColorSwatch key={c.token} hex={c.hex} token={c.token} step={c.name} />
              ))}
            </div>
          </div>

          {/* Surface */}
          <div className="mt-10">
            <h3 className="text-lg font-black text-text-high tracking-[-0.03em] mb-4">
              Surface Tokens
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {surfaceTokens.map((s) => (
                <div key={s.token} className="flex flex-col gap-1.5">
                  <div
                    className={`w-full aspect-square rounded-shape-sm ${
                      s.hex === "#ffffff" ? "border border-stroke-subtle" : ""
                    }`}
                    style={{ backgroundColor: s.hex }}
                  />
                  <div>
                    <p className="text-[11px] font-bold text-text-high">{s.name}</p>
                    <p className="text-[10px] font-medium text-text-low uppercase">{s.hex}</p>
                    <p className="text-[10px] font-medium text-text-low">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Text Tokens */}
          <div className="mt-10">
            <h3 className="text-lg font-black text-text-high tracking-[-0.03em] mb-4">
              Text Tokens
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {textTokens.map((t) => (
                <div key={t.token} className="rounded-shape-sm bg-surface-minimal p-4">
                  <p
                    className="text-lg font-bold mb-2"
                    style={{ color: t.value }}
                  >
                    Aa
                  </p>
                  <p className="text-[11px] font-bold text-text-high">{t.token}</p>
                  <p className="text-[10px] font-medium text-text-low">{t.value}</p>
                  <p className="text-[10px] font-medium text-text-low">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stroke Tokens */}
          <div className="mt-10">
            <h3 className="text-lg font-black text-text-high tracking-[-0.03em] mb-4">
              Stroke Tokens
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {strokeTokens.map((s) => (
                <div
                  key={s.token}
                  className="rounded-shape-sm p-4 bg-white"
                  style={{ border: `2px solid ${s.value}` }}
                >
                  <p className="text-[11px] font-bold text-text-high">{s.token}</p>
                  <p className="text-[10px] font-medium text-text-low">{s.value}</p>
                  <p className="text-[10px] font-medium text-text-low">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Typography ── */}
        <section className="py-12 sm:py-16 border-t border-stroke-minimal">
          <SectionHeading
            id="typography"
            title="Typography"
            description="JioType variable font (100-900). Black weight for display and headlines, Medium for body. All headline sizes carry -3% letter-spacing."
          />

          {typeCategories.map((cat) => (
            <div key={cat} className="mb-8">
              <p className="text-[10px] font-bold text-primary-50 uppercase tracking-wider mb-2">
                {cat}
              </p>
              {typeScale
                .filter((t) => t.category === cat)
                .map((t) => (
                  <TypeSpecimen key={t.token} token={t} />
                ))}
            </div>
          ))}
        </section>

        {/* ── Spacing ── */}
        <section className="py-12 sm:py-16 border-t border-stroke-minimal">
          <SectionHeading
            id="spacing"
            title="Spacing Scale"
            description="From 4xs (2px) to massive (80px). 16px horizontal margins on all screens."
          />
          <SpacingScale />
        </section>

        {/* ── Border Radius ── */}
        <section className="py-12 sm:py-16 border-t border-stroke-minimal">
          <SectionHeading
            id="radius"
            title="Border Radius"
            description="Rounded and approachable. Pill shapes (999px) dominate interactive elements. Cards use 12px."
          />
          <RadiusShowcase />
        </section>

        {/* ── Elevation ── */}
        <section className="py-12 sm:py-16 border-t border-stroke-minimal">
          <SectionHeading
            id="elevation"
            title="Depth & Elevation"
            description="Five levels from flat base screens to bold high-contrast moments."
          />
          <ElevationShowcase />

          <div className="mt-10">
            <h3 className="text-lg font-black text-text-high tracking-[-0.03em] mb-4">
              Opacity Tokens
            </h3>
            <OpacityScale />
          </div>
        </section>

        {/* ── Components ── */}
        <section className="py-12 sm:py-16 border-t border-stroke-minimal">
          <SectionHeading
            id="components"
            title="Components"
            description="Core UI building blocks styled with JBIQ tokens."
          />
          <div className="space-y-12">
            <ButtonShowcase />
            <ChipShowcase />
            <CardShowcase />
          </div>
        </section>

        {/* ── Guidelines ── */}
        <section className="py-12 sm:py-16 border-t border-stroke-minimal">
          <SectionHeading
            id="guidelines"
            title="Do's and Don'ts"
            description="Essential guidelines for using the JBIQ design system correctly."
          />
          <DosAndDonts />
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-stroke-minimal mt-8">
        <div className="max-w-[1152px] mx-auto px-4 py-8 flex items-center justify-between">
          <p className="text-xs font-medium text-text-low">
            JBIQ Design System
          </p>
          <a
            href="#hero"
            className="text-xs font-bold text-primary-50 hover:text-primary-60 transition-colors"
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
