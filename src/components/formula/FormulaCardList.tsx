import type { SearchResult } from "@/types";
import { FormulaCard } from "./FormulaCard";

interface FormulaCardListProps {
  results: SearchResult[];
  targetR: number;
  targetG: number;
  targetB: number;
  isSearching: boolean;
}

export function FormulaCardList({
  results,
  targetR,
  targetG,
  targetB,
  isSearching,
}: FormulaCardListProps) {
  if (isSearching) {
    return <div className="searching-state">Searching...</div>;
  }

  if (!results.length) {
    return <div className="empty-state">No results found.</div>;
  }

  return (
    <div className="formula-cards">
      {results.map((result, idx) => (
        <FormulaCard
          key={`${result.r}-${result.g}-${result.b}-${idx}`}
          result={result}
          targetR={targetR}
          targetG={targetG}
          targetB={targetB}
          isBest={idx === 0}
        />
      ))}
    </div>
  );
}
