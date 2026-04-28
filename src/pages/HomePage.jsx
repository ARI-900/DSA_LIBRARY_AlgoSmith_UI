// File: src/pages/HomePage.jsx

import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";
import GTestPanel from "../components/features/GTestPanel";
import { INSTALL_CODE, QUICK_START, FEATURES } from "../constants/homeData";

export default function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%)",
        border: "1px solid #1e293b", borderRadius: 16, padding: "52px 40px",
        textAlign: "center", marginBottom: 36
      }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>⚙️</div>
        <h1 style={{ fontSize: 42, fontWeight: 800, color: "#f8fafc", margin: "0 0 10px", letterSpacing: -1 }}>AlgoSmith</h1>
        <p style={{ color: "#94a3b8", fontSize: 16, margin: "0 0 8px", maxWidth: 560, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
          A professional C++ data structures library built to industry standards —
          modern C++17, CMake build system, full test coverage, and a clean
          <code style={{ color: "#818cf8" }}> namespace algosmith</code> API.
        </p>
        <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 28px" }}>
          Drop it into any project with a single <code style={{ color: "#818cf8" }}>#include &lt;algosmith/AlgoSmith.hpp&gt;</code>
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => setPage("sll")}
            style={{
              background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff",
              border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer"
            }}
          >
            Get Started →
          </button>
          <a
            href="https://github.com/your-username/DSA_LIBRARY" target="_blank" rel="noreferrer"
            style={{
              background: "#ffffff0f", color: "#e2e8f0", border: "1px solid #334155",
              borderRadius: 8, padding: "10px 24px", fontSize: 14, fontWeight: 600,
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6
            }}
          >
            ★ GitHub
          </a>
        </div>
      </div>

      {/* Badges */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 36, justifyContent: "center" }}>
        {[
          ["C++17", "#6366f1"], ["CMake 3.20+", "#22c55e"], ["93 Tests", "#f59e0b"], ["Header-only", "#06b6d4"],
          ["Rule of Five", "#ec4899"], ["Zero Runtime Deps", "#8b5cf6"], ["Windows · Linux · macOS", "#64748b"]
        ].map(([l, c]) => <Badge key={l} color={c}>{l}</Badge>)}
      </div>

      {/* Features */}
      <SectionTitle>Features</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 14, marginBottom: 36 }}>
        {FEATURES.map(f => (
          <div key={f.title} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "18px 16px" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{f.icon}</div>
            <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{f.title}</div>
            <p style={{ color: "#64748b", fontSize: 12, margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Data Structures */}
      <SectionTitle>Data Structures</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginBottom: 36 }}>
        {[
          { id: "sll", icon: "→", title: "Singly LinkedList", desc: "O(1) head & tail insert. Rule of Five. Exception-safe.", tag: "Stable" },
          { id: "dll", icon: "↔", title: "Doubly LinkedList", desc: "O(1) tail delete via prev. Bidirectional traversal.", tag: "Stable" },
          { id: "bst", icon: "⊤", title: "Binary Search Tree", desc: "4 traversals, min/max, remove (3 cases), height, full Rule of Five.", tag: "Stable" },
          { id: "graph", icon: "◎", title: "Graph", desc: "BFS, DFS, shortest path — coming soon.", tag: "Soon", soon: true },
        ].map(({ id, icon, title, desc, tag, soon }) => (
          <div
            key={id} onClick={() => !soon && setPage(id)}
            style={{
              background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: "20px 18px",
              cursor: soon ? "default" : "pointer", opacity: soon ? 0.5 : 1, transition: "border-color 0.2s,transform 0.15s"
            }}
            onMouseEnter={e => { if (!soon) { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.transform = "translateY(-2px)"; } }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e293b"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{title}</span>
              <Badge color={soon ? "#64748b" : "#22c55e"}>{tag}</Badge>
            </div>
            <p style={{ color: "#64748b", fontSize: 13, margin: 0, lineHeight: 1.5 }}>{desc}</p>
          </div>
        ))}
      </div>

      {/* Test Panel */}
      <SectionTitle>Test Coverage — Live Proof</SectionTitle>
      <p style={{ color: "#64748b", fontSize: 13, marginBottom: 16, lineHeight: 1.6 }}>
        Every method is covered by GoogleTest. Click Run Tests to replay the actual
        <code style={{ color: "#818cf8" }}> ctest</code> results from the last CI run —
        93 tests across 3 suites, 0 failures. Click any suite to expand individual test names.
      </p>
      <GTestPanel />

      {/* Install */}
      <SectionTitle>Installation</SectionTitle>
      <CodeBlock code={INSTALL_CODE} />

      {/* Quick Start */}
      <SectionTitle>Quick Start</SectionTitle>
      <CodeBlock code={QUICK_START} />
    </div>
  );
}
