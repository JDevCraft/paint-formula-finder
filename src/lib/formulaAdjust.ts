import type { TintEntry, AdjustedTint } from "@/types";
import { luminance, saturation } from "./colorMath";

export function computeAdjustedFormula(
  tints: TintEntry[],
  srcR: number, srcG: number, srcB: number,
  tgtR: number, tgtG: number, tgtB: number
): { adjustedTints: AdjustedTint[]; ratio: number } {
  const srcLum = luminance(srcR, srcG, srcB);
  const tgtLum = luminance(tgtR, tgtG, tgtB);
  const lumRatio = srcLum > 0.01 ? tgtLum / srcLum : 1.0;

  const srcSat = saturation(srcR, srcG, srcB);
  const tgtSat = saturation(tgtR, tgtG, tgtB);
  const satRatio = srcSat > 1 ? tgtSat / srcSat : 1.0;

  const ratio = Math.min(Math.max(0.5 * (lumRatio + satRatio), 0.2), 4.0);

  const adjustedTints: AdjustedTint[] = tints.map(([code, oz]) => ({
    code,
    origOz: oz,
    adjOz: Math.round(oz * ratio * 100) / 100,
  }));

  return { adjustedTints, ratio };
}
