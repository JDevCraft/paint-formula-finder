import type { AdjustedTint, TintCode } from "@/types";
import { TINT_META } from "@/lib/tintMeta";

interface AdjustedFormulaProps {
  adjustedTints: AdjustedTint[];
}

export function AdjustedFormula({ adjustedTints }: AdjustedFormulaProps) {
  const maxOz = Math.max(...adjustedTints.map((t) => t.adjOz), 1);

  return (
    <div className="adj-section">
      <div className="adj-label">Adjusted Formula</div>
      <div className="adj-grid">
        {adjustedTints.map(({ code, origOz, adjOz }) => {
          const meta = TINT_META[code as TintCode];
          const delta = adjOz - origOz;
          const deltaClass =
            delta > 0.005 ? "adj-up" : delta < -0.005 ? "adj-dn" : "adj-same";
          const deltaLabel =
            delta > 0.005 ? `+${delta.toFixed(2)}` : delta < -0.005 ? delta.toFixed(2) : "=";
          const barPct = Math.min((adjOz / maxOz) * 100, 100);

          return (
            <div key={code} className="adj-row">
              <span className="adj-code">{code}</span>
              <div className="adj-bar-wrap">
                <div
                  className="adj-bar"
                  style={{
                    width: `${barPct}%`,
                    background: meta?.hex ?? "#888",
                  }}
                />
              </div>
              <span className="adj-oz">{adjOz.toFixed(2)}</span>
              <span className={`adj-delta ${deltaClass}`}>{deltaLabel}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
