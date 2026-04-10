"use client";

interface ColorPreviewProps {
  r: number;
  g: number;
  b: number;
  hex: string;
}

export function ColorPreview({ r, g, b, hex }: ColorPreviewProps) {
  return (
    <div
      className="color-preview"
      style={{ background: `rgb(${r},${g},${b})` }}
    >
      <span className="hex-badge">{hex.toUpperCase()}</span>
    </div>
  );
}
