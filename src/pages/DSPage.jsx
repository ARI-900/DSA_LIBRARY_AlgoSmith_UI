// File: src/pages/DSPage.jsx

import { useState } from "react";
import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";

export default function DSPage({ data }) {
  const [activeEx, setActiveEx] = useState(0);

  return (
    <div>
      <div style={{ background: "linear-gradient(135deg,#0f172a,#1e1b4b)", border: "1px solid #1e293b", borderRadius: 14, padding: "32px 28px", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Badge color="#22c55e">Stable</Badge><Badge color="#6366f1">C++17</Badge>
        </div>
        <h1 style={{ color: "#f8fafc", fontSize: 30, fontWeight: 800, margin: "0 0 6px" }}>{data.title}</h1>
        <code style={{ color: "#818cf8", fontSize: 15 }}>{data.subtitle}</code>
        <div style={{ marginTop: 16, marginBottom: 16 }}>
          <CodeBlock code={data.include} />
        </div>
        <p style={{ color: "#94a3b8", fontSize: 13.5, margin: 0, lineHeight: 1.75, whiteSpace: "pre-line" }}>{data.description}</p>
      </div>

      <SectionTitle>Complexity Reference</SectionTitle>
      <div style={{ overflowX: "auto", marginBottom: 8 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#0f172a" }}>
              {["Method", "Time", "Space", "Note"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#64748b", fontWeight: 600, borderBottom: "1px solid #1e293b" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.complexity.map((r, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #0f172a", background: i % 2 === 0 ? "#0a0f1e" : "transparent" }}>
                <td style={{ padding: "9px 14px", color: "#818cf8", fontFamily: "monospace" }}>{r.method}</td>
                <td style={{ padding: "9px 14px" }}><Badge color="#22c55e">{r.time}</Badge></td>
                <td style={{ padding: "9px 14px" }}><Badge color="#06b6d4">{r.space}</Badge></td>
                <td style={{ padding: "9px 14px", color: "#64748b", fontSize: 12 }}>{r.note || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>API Reference</SectionTitle>
      {data.methods.map(group => (
        <div key={group.group} style={{ marginBottom: 24 }}>
          <h3 style={{ color: "#818cf8", fontSize: 12, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", margin: "0 0 10px" }}>
            {group.group}
          </h3>
          {group.items.map((item, i) => (
            <div key={i} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 10, padding: "14px 16px", marginBottom: 8 }}>
              <code style={{ color: "#e2e8f0", fontSize: 13, display: "block", marginBottom: 6 }}>{item.sig}</code>
              <p style={{ color: "#94a3b8", fontSize: 13, margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
              {item.throws && (
                <p style={{ color: "#f87171", fontSize: 12, margin: "6px 0 0", display: "flex", alignItems: "center", gap: 4 }}>
                  ⚠ Throws: <code style={{ color: "#fca5a5" }}>{item.throws}</code>
                </p>
              )}
            </div>
          ))}
        </div>
      ))}

      <SectionTitle>Examples</SectionTitle>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {data.examples.map((ex, i) => (
          <button
            key={i} onClick={() => setActiveEx(i)}
            style={{
              background: activeEx === i ? "#6366f1" : "#0f172a", color: activeEx === i ? "#fff" : "#94a3b8",
              border: `1px solid ${activeEx === i ? "#6366f1" : "#1e293b"}`, borderRadius: 7,
              padding: "6px 14px", fontSize: 13, cursor: "pointer", transition: "all 0.2s"
            }}
          >
            {ex.title}
          </button>
        ))}
      </div>
      <CodeBlock code={data.examples[activeEx].code} />
    </div>
  );
}
