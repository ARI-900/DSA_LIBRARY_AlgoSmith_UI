// File: src/components/features/GTestPanel.jsx

import { useState, useEffect } from "react";
import Badge from "../ui/Badge";
import { SUITES } from "../../constants/gtestData";

export default function GTestPanel() {
  const [running, setRunning] = useState(false);
  const [done, setDone]       = useState(false);
  const [step, setStep]       = useState(-1);   // which suite is "active"
  const [expanded, setExpanded] = useState({});

  const run = () => {
    if (running || done) {
      setRunning(false); setDone(false); setStep(-1); setExpanded({});
      setTimeout(() => startRun(), 50);
      return;
    }
    startRun();
  };

  const startRun = () => {
    setRunning(true); setDone(false); setStep(0);
  };

  useEffect(() => {
    if (!running || step < 0) return;
    if (step >= SUITES.length) { setRunning(false); setDone(true); return; }
    const t = setTimeout(() => setStep(s => s + 1), 900);
    return () => clearTimeout(t);
  }, [running, step]);

  const toggleExpand = id => setExpanded(e => ({ ...e, [id]: !e[id] }));

  const totalTests = SUITES.reduce((a, s) => a + s.count, 0);

  return (
    <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 14, overflow: "hidden" }}>
      {/* terminal bar */}
      <div style={{ background: "#0d1117", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #1e293b" }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56", display: "inline-block" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e", display: "inline-block" }} />
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f", display: "inline-block" }} />
        <span style={{ color: "#475569", fontSize: 12, marginLeft: 8, fontFamily: "monospace" }}>ctest — AlgoSmith Test Suite</span>
        <button
          onClick={run}
          style={{
            marginLeft: "auto", background: done ? "#22c55e22" : "#6366f122",
            border: `1px solid ${done ? "#22c55e55" : "#6366f155"}`, color: done ? "#22c55e" : "#818cf8",
            borderRadius: 6, padding: "4px 14px", fontSize: 12, cursor: "pointer"
          }}
        >
          {running ? "Running…" : done ? "↺ Re-run" : "▶ Run Tests"}
        </button>
      </div>

      {/* output area */}
      <div style={{ padding: "16px", fontFamily: "monospace", fontSize: 13 }}>
        {/* idle state */}
        {!running && !done && (
          <p style={{ color: "#334155", margin: 0 }}>$ ctest --output-on-failure<span style={{ animation: "blink 1s infinite" }}>_</span></p>
        )}

        {/* suite rows */}
        {(running || done) && SUITES.map((suite, i) => {
          const suiteActive = i < step;
          const isExpanded  = expanded[suite.name];
          return (
            <div key={suite.name} style={{ marginBottom: 8 }}>
              <div
                onClick={() => suiteActive && toggleExpand(suite.name)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                  background: suiteActive ? "#0f1f0f" : "#0d1117", borderRadius: 8,
                  border: `1px solid ${suiteActive ? "#22c55e33" : "#1e293b"}`,
                  cursor: suiteActive ? "pointer" : "default", transition: "all 0.3s"
                }}
              >
                <span style={{ fontSize: 16 }}>{suiteActive ? "✓" : i === step ? "⟳" : "○"}</span>
                <span style={{ color: suiteActive ? "#22c55e" : i === step ? "#fbbf24" : "#475569", fontWeight: 600 }}>
                  {suite.name}
                </span>
                {suiteActive && (
                  <>
                    <Badge color="#22c55e">{suite.count}/{suite.count} passed</Badge>
                    <span style={{ color: "#334155", fontSize: 11, marginLeft: "auto" }}>{suite.time}s</span>
                    <span style={{ color: "#334155", fontSize: 11 }}>{isExpanded ? "▲" : "▼"}</span>
                  </>
                )}
                {i === step && !done && (
                  <span style={{ color: "#fbbf24", fontSize: 11 }}>running {suite.count} tests…</span>
                )}
              </div>

              {/* expanded individual tests */}
              {suiteActive && isExpanded && (
                <div style={{ margin: "4px 0 0 20px", padding: "8px 12px", background: "#070d18", borderRadius: 8, border: "1px solid #0f2010" }}>
                  {suite.tests.map((t, ti) => (
                    <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 0", borderBottom: ti < suite.tests.length - 1 ? "1px solid #0a1525" : "none" }}>
                      <span style={{ color: "#22c55e", fontSize: 11 }}>✓</span>
                      <span style={{ color: "#64748b", fontSize: 11 }}>{ti + 1}.</span>
                      <span style={{ color: "#94a3b8", fontSize: 12 }}>{t}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* summary */}
        {done && (
          <div style={{ marginTop: 12, padding: "12px 16px", background: "#0f1f0f", border: "1px solid #22c55e44", borderRadius: 10 }}>
            <div style={{ color: "#22c55e", fontWeight: 700, fontSize: 14 }}>
              ✓ 100% tests passed, 0 tests failed out of {totalTests}
            </div>
            <div style={{ color: "#4ade80", fontSize: 12, marginTop: 4 }}>
              Total Test time (real) = 38.52 sec · {SUITES.length} suites · {totalTests} assertions
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
