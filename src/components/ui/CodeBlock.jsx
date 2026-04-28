// File: src/components/ui/CodeBlock.jsx

import CopyButton from "./CopyButton";

export default function CodeBlock({ code }) {
  return (
    <div style={{ position: "relative", margin: "10px 0" }}>
      <pre
        style={{
          background: "#0d1117", border: "1px solid #30363d",
          borderRadius: 10, padding: "18px 16px",
          overflowX: "auto", fontSize: 13,
          lineHeight: 1.65, color: "#e6edf3", margin: 0,
        }}
      >
        <code>{code}</code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}
