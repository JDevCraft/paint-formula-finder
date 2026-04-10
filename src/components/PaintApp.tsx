"use client";

import { useColorState } from "@/hooks/useColorState";
import { useFormulaSearch } from "@/hooks/useFormulaSearch";
import { ColorPreview } from "@/components/ui/ColorPreview";
import { RGBSliders } from "@/components/ui/RGBSliders";
import { RGBNumberInputs } from "@/components/ui/RGBNumberInputs";
import { HexInput } from "@/components/ui/HexInput";
import { MetricsMini } from "@/components/ui/MetricsMini";
import { FormulaCardList } from "@/components/formula/FormulaCardList";
import { DATA } from "@/data/formulas";

export function PaintApp() {
  const color = useColorState({ r: 190, g: 214, b: 206 });
  const { results, isSearching, searchTimeMs } = useFormulaSearch(color);

  const bestDeltaE = results.length > 0 ? results[0].distance : null;
  const bestRatio = results.length > 0 ? results[0].adjustmentRatio : null;

  return (
    <div className="layout">
      {/* LEFT: Controls */}
      <aside className="left">
        {/* Logo */}
        <div className="logo">
          <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="14" cy="14" r="13" stroke="#2d4a3e" strokeWidth="2" />
            <circle cx="14" cy="14" r="6" fill="#2d4a3e" />
            <circle cx="14" cy="14" r="2" fill="#fff" />
          </svg>
          <div>
            <div className="logo-text">PAINT FORMULA</div>
            <div className="logo-sub">KNN Color Matcher</div>
          </div>
        </div>

        {/* Color preview swatch */}
        <ColorPreview r={color.r} g={color.g} b={color.b} hex={color.hex} />

        {/* RGB Sliders */}
        <RGBSliders
          r={color.r}
          g={color.g}
          b={color.b}
          onChange={color.setFromSliders}
        />

        <div className="section-sep" />

        {/* Number inputs */}
        <RGBNumberInputs
          r={color.r}
          g={color.g}
          b={color.b}
          onChange={color.setFromNumbers}
        />

        {/* Hex input */}
        <HexInput hex={color.hex} onCommit={color.setFromHex} />

        <div className="section-sep" />

        {/* Metrics */}
        <div className="section-label">Search metrics</div>
        <MetricsMini
          totalRecords={DATA.length}
          searchTimeMs={searchTimeMs}
          bestDeltaE={bestDeltaE}
          adjustmentRatio={bestRatio}
        />
      </aside>

      {/* RIGHT: Results */}
      <main className="right">
        <div>
          <div className="page-title">Formula Results</div>
          <div className="page-sub">
            Top 5 closest matches from {DATA.length.toLocaleString()} paint records
          </div>
        </div>

        {results.length > 0 && (
          <div className="results-header">
            <div style={{ fontWeight: 500, fontSize: 14 }}>
              {results.length} closest formulas
            </div>
            <div className="results-count">
              ΔE = Euclidean distance to target color
            </div>
          </div>
        )}

        <FormulaCardList
          results={results}
          targetR={color.r}
          targetG={color.g}
          targetB={color.b}
          isSearching={isSearching}
        />
      </main>
    </div>
  );
}
