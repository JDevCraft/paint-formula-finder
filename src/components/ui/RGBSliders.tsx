"use client";

interface RGBSlidersProps {
  r: number;
  g: number;
  b: number;
  onChange: (r: number, g: number, b: number) => void;
}

export function RGBSliders({ r, g, b, onChange }: RGBSlidersProps) {
  const channels: Array<{ label: string; value: number; className: string }> = [
    { label: "R", value: r, className: "slider-r" },
    { label: "G", value: g, className: "slider-g" },
    { label: "B", value: b, className: "slider-b" },
  ];

  const handleChange = (channel: "r" | "g" | "b", val: number) => {
    onChange(
      channel === "r" ? val : r,
      channel === "g" ? val : g,
      channel === "b" ? val : b
    );
  };

  return (
    <div className="sliders">
      {channels.map(({ label, value, className }) => {
        const ch = label.toLowerCase() as "r" | "g" | "b";
        return (
          <div key={label} className="slider-row">
            <span className="slider-label">{label}</span>
            <input
              type="range"
              min={0}
              max={255}
              value={value}
              className={className}
              onChange={(e) => handleChange(ch, Number(e.target.value))}
            />
            <span className="slider-val">{value}</span>
          </div>
        );
      })}
    </div>
  );
}
