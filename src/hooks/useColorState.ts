"use client";

import { useState, useCallback } from "react";
import type { RGB } from "@/types";
import { clamp, rgbToHex, hexToRgb } from "@/lib/colorMath";

export interface ColorState extends RGB {
  hex: string;
  setFromSliders: (r: number, g: number, b: number) => void;
  setFromNumbers: (r: number, g: number, b: number) => void;
  setFromHex: (hex: string) => boolean;
}

export function useColorState(initial: RGB = { r: 190, g: 214, b: 206 }): ColorState {
  const [color, setColor] = useState<RGB>(initial);

  const setFromSliders = useCallback((r: number, g: number, b: number) => {
    setColor({ r, g, b });
  }, []);

  const setFromNumbers = useCallback((r: number, g: number, b: number) => {
    setColor({ r: clamp(r), g: clamp(g), b: clamp(b) });
  }, []);

  const setFromHex = useCallback((hex: string): boolean => {
    const rgb = hexToRgb(hex);
    if (!rgb) return false;
    setColor(rgb);
    return true;
  }, []);

  return {
    ...color,
    hex: rgbToHex(color.r, color.g, color.b),
    setFromSliders,
    setFromNumbers,
    setFromHex,
  };
}
