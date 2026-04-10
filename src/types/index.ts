export type BaseCode = "A" | "P" | "M";
export type TintCode =
  | "KX"
  | "B"
  | "DXE"
  | "E"
  | "F"
  | "L"
  | "BS"
  | "BVE"
  | "C"
  | "AXX"
  | "ORE"
  | "REE"
  | "RS"
  | "ZS";

export type TintEntry = [TintCode, number];

// Raw record from DATA array: [R, G, B, BaseCode, [[TintCode, oz], ...]]
export type FormulaRecord = [
  number,
  number,
  number,
  BaseCode,
  TintEntry[]
];

export interface AdjustedTint {
  code: TintCode;
  origOz: number;
  adjOz: number;
}

export interface SearchResult {
  r: number;
  g: number;
  b: number;
  baseCode: BaseCode;
  tints: TintEntry[];
  distance: number;
  adjustedTints: AdjustedTint[];
  adjustmentRatio: number;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}
