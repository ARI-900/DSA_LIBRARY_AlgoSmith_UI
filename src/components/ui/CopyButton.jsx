// File: src/components/ui/CopyButton.jsx

import { useState } from "react";

export default function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        position: "absolute", top: 10, right: 10,
        background: copied ? "#22c55e22" : "#ffffff14",
        border: `1px solid ${copied ? "#22c55e55" : "#ffffff22"}`,
        color: copied ? "#22c55e" : "#94a3b8",
        borderRadius: 6, padding: "3px 10px",
        fontSize: 11, cursor: "pointer", transition: "all 0.2s",
      }}
    >
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}
