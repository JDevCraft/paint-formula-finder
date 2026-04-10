"use client";

import { useState, useEffect, useRef } from "react";
import type { RGB, SearchResult } from "@/types";
import { predictionService } from "@/lib/predictionService";

export interface SearchState {
  results: SearchResult[];
  isSearching: boolean;
  searchTimeMs: number;
}

export function useFormulaSearch(color: RGB): SearchState {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchTimeMs, setSearchTimeMs] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      setIsSearching(true);
      const t0 = performance.now();
      const found = await predictionService.findFormulas(color.r, color.g, color.b);
      const elapsed = performance.now() - t0;
      setResults(found);
      setSearchTimeMs(Math.round(elapsed * 10) / 10);
      setIsSearching(false);
    }, 250);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [color.r, color.g, color.b]);

  return { results, isSearching, searchTimeMs };
}
