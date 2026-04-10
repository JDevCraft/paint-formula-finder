"use client";

interface RGBNumberInputsProps {
  r: number;
  g: number;
  b: number;
  onChange: (r: number, g: number, b: number) => void;
}

export function RGBNumberInputs({ r, g, b, onChange }: RGBNumberInputsProps) {
  const channels: Array<{ label: string; value: number; ch: "r" | "g" | "b" }> = [
    { label: "Red", value: r, ch: "r" },
    { label: "Green", value: g, ch: "g" },
    { label: "Blue", value: b, ch: "b" },
  ];

  const handleChange = (channel: "r" | "g" | "b", val: number) => {
    onChange(
      channel === "r" ? val : r,
      channel === "g" ? val : g,
      channel === "b" ? val : b
    );
  };

  return (
    <div className="rgb-input-row">
      {channels.map(({ label, value, ch }) => (
        <div key={ch} className="rgb-input-group">
          <label>{label}</label>
          <input
            type="number"
            min={0}
            max={255}
            value={value}
            onChange={(e) => handleChange(ch, Number(e.target.value))}
          />
        </div>
      ))}
    </div>
  );
}
