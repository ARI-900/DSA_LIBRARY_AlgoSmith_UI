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
      className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 rounded-md px-2.5 py-1 text-[10px] sm:text-[11px] cursor-pointer transition-all duration-200 border ${
        copied 
          ? "bg-green-500/20 border-green-500/40 text-green-500" 
          : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-300"
      }`}
    >
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}
