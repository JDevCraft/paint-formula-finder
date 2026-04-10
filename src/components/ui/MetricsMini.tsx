interface MetricsMiniProps {
  totalRecords: number;
  searchTimeMs: number;
  bestDeltaE: number | null;
  adjustmentRatio: number | null;
}

export function MetricsMini({
  totalRecords,
  searchTimeMs,
  bestDeltaE,
  adjustmentRatio,
}: MetricsMiniProps) {
  const isGoodMatch = bestDeltaE !== null && bestDeltaE < 10;

  return (
    <div className="metrics-mini">
      <div className="metric-mini">
        <div className="metric-mini-val">{totalRecords.toLocaleString('en-US')}</div>
        <div className="metric-mini-lbl">Records searched</div>
      </div>
      <div className="metric-mini">
        <div className="metric-mini-val">{searchTimeMs}ms</div>
        <div className="metric-mini-lbl">Search time</div>
      </div>
      <div className={`metric-mini ${isGoodMatch ? "good" : "warn"}`}>
        <div className="metric-mini-val">
          {bestDeltaE !== null ? bestDeltaE.toFixed(1) : "—"}
        </div>
        <div className="metric-mini-lbl">Best ΔE</div>
      </div>
      <div className="metric-mini">
        <div className="metric-mini-val">
          {adjustmentRatio !== null ? `${adjustmentRatio.toFixed(2)}×` : "—"}
        </div>
        <div className="metric-mini-lbl">Adj. ratio</div>
      </div>
    </div>
  );
}
