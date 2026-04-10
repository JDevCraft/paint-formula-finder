import type { SearchResult } from "@/types";
import { DATA } from "@/data/formulas";
import { colorDist } from "./colorMath";
import { computeAdjustedFormula } from "./formulaAdjust";

export function findFormula(r: number, g: number, b: number): SearchResult[] {
  const results = DATA.map((rec) => ({
    rec,
    distance: colorDist(r, g, b, rec[0], rec[1], rec[2]),
  }));

  results.sort((a, b) => a.distance - b.distance);
  const top5 = results.slice(0, 5);

  return top5.map(({ rec, distance }) => {
    const [srcR, srcG, srcB, baseCode, tints] = rec;
    const { adjustedTints, ratio } = computeAdjustedFormula(
      tints,
      srcR, srcG, srcB,
      r, g, b
    );
    return {
      r: srcR,
      g: srcG,
      b: srcB,
      baseCode,
      tints,
      distance,
      adjustedTints,
      adjustmentRatio: ratio,
    };
  });
}
