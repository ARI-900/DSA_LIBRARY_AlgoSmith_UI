// File: src/components/ui/CodeBlock.jsx

import CopyButton from "./CopyButton";

export default function CodeBlock({ code }) {
  return (
    <div className="relative my-2.5 w-full">
      <pre className="bg-[#0d1117] border border-[#30363d] rounded-xl p-3.5 sm:p-4 md:p-[18px] pb-4 overflow-x-auto text-[11px] sm:text-[12px] md:text-[13px] leading-relaxed text-[#e6edf3] m-0 w-full max-w-full">
        <code>{code}</code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}
