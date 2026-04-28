// File: src/App.jsx

import { useState, useRef, useEffect } from "react";
import { NAV } from "./constants/navData";
import { DS_PAGES } from "./data/dsData";
import Badge from "./components/ui/Badge";
import HomePage from "./pages/HomePage";
import DSPage from "./pages/DSPage";
import GraphPage from "./pages/GraphPage";
import SandboxPage from "./pages/SandboxPage";
import ContributePage from "./pages/ContributePage";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [page]);

  const current = NAV.find(n => n.id === page);

  return (
    <div style={{
      display: "flex", height: "100vh", background: "#020817",
      color: "#e2e8f0", fontFamily: "'Inter',system-ui,sans-serif", overflow: "hidden"
    }}>
      {/* Sidebar */}
      <aside style={{
        width: 230, flexShrink: 0, background: "#0a0f1e",
        borderRight: "1px solid #1e293b", display: "flex", flexDirection: "column"
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid #1e293b" }}>
          <div
            style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
            onClick={() => setPage("home")}
          >
            <span style={{ fontSize: 22 }}>⚙️</span>
            <span style={{ fontWeight: 800, fontSize: 17, color: "#f8fafc", letterSpacing: -0.5 }}>AlgoSmith</span>
          </div>
          <div style={{ color: "#334155", fontSize: 11, marginTop: 4, paddingLeft: 32 }}>v1.0.0 · C++17</div>
        </div>

        {/* Nav groups */}
        <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          {/* Library */}
          <div style={{
            color: "#334155", fontSize: 10, fontWeight: 700, letterSpacing: 1.2,
            padding: "8px 8px 6px", textTransform: "uppercase"
          }}>Library</div>
          {NAV.filter(n => ["home", "sll", "dll", "bst", "graph"].includes(n.id)).map(({ id, label, icon, soon }) => (
            <button
              key={id}
              onClick={() => !soon && setPage(id)}
              style={{
                width: "100%", textAlign: "left", display: "flex", alignItems: "center",
                gap: 10, padding: "9px 10px", borderRadius: 8, border: "none",
                background: page === id ? "#6366f122" : "transparent",
                color: page === id ? "#818cf8" : soon ? "#334155" : "#94a3b8",
                fontSize: 13, fontWeight: page === id ? 600 : 400,
                cursor: soon ? "default" : "pointer", marginBottom: 2, transition: "background 0.15s"
              }}
            >
              <span style={{ fontSize: 15, width: 18, textAlign: "center" }}>{icon}</span>
              <span style={{ flex: 1 }}>{label}</span>
              {soon && <Badge color="#64748b">Soon</Badge>}
              {page === id && <span style={{ color: "#6366f1", fontSize: 16 }}>›</span>}
            </button>
          ))}

          {/* Developer */}
          <div style={{
            color: "#334155", fontSize: 10, fontWeight: 700, letterSpacing: 1.2,
            padding: "16px 8px 6px", textTransform: "uppercase"
          }}>Developer</div>
          {NAV.filter(n => ["sandbox", "contribute"].includes(n.id)).map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setPage(id)}
              style={{
                width: "100%", textAlign: "left", display: "flex", alignItems: "center",
                gap: 10, padding: "9px 10px", borderRadius: 8, border: "none",
                background: page === id ? "#6366f122" : "transparent",
                color: page === id ? "#818cf8" : "#94a3b8",
                fontSize: 13, fontWeight: page === id ? 600 : 400,
                cursor: "pointer", marginBottom: 2, transition: "background 0.15s"
              }}
            >
              <span style={{ fontSize: 15, width: 18, textAlign: "center" }}>{icon}</span>
              <span style={{ flex: 1 }}>{label}</span>
              {page === id && <span style={{ color: "#6366f1", fontSize: 16 }}>›</span>}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: "12px 18px", borderBottom: "none", borderTop: "1px solid #1e293b" }}>
          <a
            href="https://github.com/your-username/DSA_LIBRARY" target="_blank" rel="noreferrer"
            style={{ color: "#475569", fontSize: 12, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}
          >
            ★ View on GitHub
          </a>
        </div>
      </aside>

      {/* Main */}
      <main ref={contentRef} style={{ flex: 1, overflowY: "auto", padding: "32px 36px" }}>
        {/* Breadcrumb */}
        <div style={{ color: "#334155", fontSize: 12, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ cursor: "pointer", color: "#475569" }} onClick={() => setPage("home")}>AlgoSmith</span>
          {page !== "home" && (
            <><span>›</span><span style={{ color: "#818cf8" }}>{current?.label}</span></>
          )}
        </div>

        <div style={{ maxWidth: 860 }}>
          {page === "home"       && <HomePage setPage={setPage} />}
          {page === "sll"        && <DSPage data={DS_PAGES.sll} />}
          {page === "dll"        && <DSPage data={DS_PAGES.dll} />}
          {page === "bst"        && <DSPage data={DS_PAGES.bst} />}
          {page === "graph"      && <GraphPage />}
          {page === "sandbox"    && <SandboxPage />}
          {page === "contribute" && <ContributePage />}
        </div>
      </main>
    </div>
  );
}
