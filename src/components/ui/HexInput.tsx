"use client";

import { useState } from "react";

interface HexInputProps {
  hex: string;
  onCommit: (hex: string) => boolean;
}

export function HexInput({ hex, onCommit }: HexInputProps) {
  const [draft, setDraft] = useState(hex);
  const [invalid, setInvalid] = useState(false);

  // Keep draft in sync when color changes externally (slider/number)
  // only if not being actively edited - use key from parent or just sync on blur
  const handleChange = (val: string) => {
    setDraft(val);
    setInvalid(false);
  };

  const commit = () => {
    const ok = onCommit(draft);
    if (!ok) {
      setInvalid(true);
    } else {
      setInvalid(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") commit();
  };

  // Sync draft when hex prop changes (from slider/number inputs)
  if (draft !== hex && !invalid) {
    setDraft(hex);
  }

  return (
    <div className="hex-input-row">
      <div className="hex-input-group">
        <label>Hex</label>
        <input
          type="text"
          value={draft}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          placeholder="#RRGGBB"
          className={invalid ? "invalid" : ""}
          spellCheck={false}
        />
      </div>
      <button className="btn-find" onClick={commit}>
        Find
      </button>
    </div>
  );
}
