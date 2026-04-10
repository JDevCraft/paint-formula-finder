import type { SearchResult } from "@/types";
import { findFormula } from "./knnSearch";

export interface PredictionService {
  findFormulas(r: number, g: number, b: number): Promise<SearchResult[]>;
}

export const knnService: PredictionService = {
  findFormulas: async (r, g, b) => findFormula(r, g, b),
};

// Future: swap with claudeService when NEXT_PUBLIC_USE_AI=true
// export const claudeService: PredictionService = { ... }

export const predictionService: PredictionService = knnService;
