import type { SearchResult } from "@/types";
import { BASE_META } from "@/lib/baseMeta";
import { rgbToHex, distClass, distLabel } from "@/lib/colorMath";
import { TintRow } from "./TintRow";
import { AdjustedFormula } from "./AdjustedFormula";

interface FormulaCardProps {
  result: SearchResult;
  targetR: number;
  targetG: number;
  targetB: number;
  isBest: boolean;
}

export function FormulaCard({
  result,
  targetR,
  targetG,
  targetB,
  isBest,
}: FormulaCardProps) {
  const { r, g, b, baseCode, tints, distance, adjustedTints } = result;
  const matchHex = rgbToHex(r, g, b);
  const targetHex = rgbToHex(targetR, targetG, targetB);
  const dc = distClass(distance);

  return (
    <div className={`formula-card ${isBest ? "best" : ""}`}>
      <div className="card-top">
        <div className="card-swatch" style={{ background: matchHex }} />
        <div className="card-info">
          <div className="card-code">{BASE_META[baseCode]}</div>
          <div className="card-base">
            RGB ({r},{g},{b}) · {isBest ? "Best match" : "Close match"}
          </div>
          <div className="card-dist">
            ΔE:{" "}
            <span className={`dist-val dist-${dc}`}>{distance.toFixed(1)}</span>{" "}
            <span className="dist-label">{distLabel(distance)}</span>
          </div>
        </div>
        {isBest && <div className="card-best-badge">★ Best</div>}
        <div className="swatch-compare">
          <span style={{ background: matchHex }} />
          <span className="arrow-sep">→</span>
          <span style={{ background: targetHex }} />
        </div>
      </div>

      <div className="formula-grid">
        {tints.map((tint) => (
          <TintRow key={tint[0]} tint={tint} />
        ))}
      </div>

      {distance > 5 && (
        <AdjustedFormula adjustedTints={adjustedTints} />
      )}
    </div>
  );
}
