import type { TintCode, TintEntry } from "@/types";
import { TINT_META } from "@/lib/tintMeta";

interface TintRowProps {
  tint: TintEntry;
}

export function TintRow({ tint }: TintRowProps) {
  const [code, oz] = tint;
  const meta = TINT_META[code as TintCode];

  return (
    <div className="tint-row">
      <div
        className="tint-dot"
        style={{
          background: meta?.hex ?? "#ccc",
          border: "1px solid rgba(0,0,0,0.15)",
        }}
      />
      <div className="tint-info">
        <div className="tint-code">{code}</div>
        <div className="tint-name">{meta?.name ?? code}</div>
      </div>
      <div className="tint-oz">{oz.toFixed(2)}</div>
    </div>
  );
}
