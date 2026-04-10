import type { TintCode } from "@/types";

export const TINT_META: Record<TintCode, { name: string; hex: string }> = {
  KX:  { name: "Titanium Dioxide",   hex: "#f0f0f0" },
  B:   { name: "Lamp Black",         hex: "#1a1a1a" },
  DXE: { name: "Hi-Strength Green",  hex: "#2a8a40" },
  E:   { name: "Phthalo Blue",       hex: "#1a60d0" },
  F:   { name: "Red Oxide",          hex: "#a03020" },
  L:   { name: "Raw Umber",          hex: "#7a5030" },
  BS:  { name: "Magenta",            hex: "#e040a0" },
  BVE: { name: "Hi-Strength Yellow", hex: "#f0e020" },
  C:   { name: "Yellow Oxide",       hex: "#c8a030" },
  AXX: { name: "Organic Yellow",     hex: "#f5c842" },
  ORE: { name: "Hi-Strength Orange", hex: "#e07020" },
  REE: { name: "Hi-Strength Red",    hex: "#d02020" },
  RS:  { name: "Blue HS",            hex: "#1050c0" },
  ZS:  { name: "Violet",             hex: "#6a20a0" },
};
