// File: src/components/features/GTestPanel.jsx

import { useState, useEffect } from "react";
import Badge from "../ui/Badge";
import { SUITES } from "../../constants/gtestData";

export default function GTestPanel() {
  const [running, setRunning] = useState(false);
  const [done, setDone]       = useState(false);
  const [step, setStep]       = useState(-1);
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
    <div className="bg-[#0a0f1e] border border-slate-800 rounded-xl overflow-hidden w-full max-w-full">
      {/* terminal bar */}
      <div className="bg-[#0d1117] px-3 py-2.5 md:px-4 flex items-center gap-2 border-b border-slate-800 w-full">
        <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500 shrink-0" />
        <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500 shrink-0" />
        <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500 shrink-0" />
        <span className="text-slate-500 text-[10px] md:text-xs ml-1 md:ml-2 font-mono whitespace-nowrap overflow-hidden text-ellipsis truncate sm:hidden">ctest</span>
        <span className="text-slate-500 text-xs ml-2 font-mono hidden sm:inline">ctest — AlgoSmith Test</span>
        <button
          onClick={run}
          className={`ml-auto shrink-0 rounded-md px-2.5 py-1 md:px-3 md:py-1 font-sans text-[10px] md:text-xs font-semibold md:font-normal cursor-pointer transition-colors border ${
            done ? "bg-green-500/10 border-green-500/30 text-green-500" : "bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20"
          }`}
        >
          {running ? "Running…" : done ? "↺ Re-run" : "▶ Run Tests"}
        </button>
      </div>

      {/* output area */}
      <div className="p-3 md:p-4 font-mono text-[11px] md:text-[13px] overflow-x-auto w-full">
        {/* idle state */}
        {!running && !done && (
          <p className="text-slate-600 m-0">$ ctest --output-on-failure<span className="animate-pulse">_</span></p>
        )}

        {/* suite rows */}
        {(running || done) && SUITES.map((suite, i) => {
          const suiteActive = i < step;
          const isExpanded  = expanded[suite.name];
          return (
            <div key={suite.name} className="mb-2">
              <div
                onClick={() => suiteActive && toggleExpand(suite.name)}
                className={`flex flex-wrap sm:flex-nowrap items-center gap-1.5 md:gap-2 px-2 py-1.5 md:px-3 md:py-2 rounded-lg border transition-all duration-300 w-full ${
                  suiteActive ? "bg-[#0f1f0f] border-green-500/20 cursor-pointer" : "bg-[#0d1117] border-slate-800 cursor-default"
                }`}
              >
                <span className="text-sm md:text-base shrink-0">{suiteActive ? "✓" : i === step ? "⟳" : "○"}</span>
                <span className={`font-semibold shrink-0 text-[11px] md:text-sm ${suiteActive ? "text-green-500" : i === step ? "text-yellow-400" : "text-slate-500"}`}>
                  {suite.name}
                </span>
                
                {suiteActive && (
                  <div className="flex items-center gap-2 ml-auto">
                    <div className="hidden sm:block"><Badge color="#22c55e">{suite.count}/{suite.count} pass</Badge></div>
                    <span className="text-slate-600 text-[9px] md:text-xs shrink-0">{suite.time}s</span>
                    <span className="text-slate-600 text-[9px] md:text-xs shrink-0">{isExpanded ? "▲" : "▼"}</span>
                  </div>
                )}
                {i === step && !done && (
                  <span className="text-yellow-400 text-[9px] md:text-xs ml-auto sm:ml-2 whitespace-nowrap">running…</span>
                )}
              </div>

              {/* expanded tests */}
              {suiteActive && isExpanded && (
                <div className="mt-1 ml-2 md:ml-4 px-2 py-2 md:px-3 bg-[#070d18] rounded-lg border border-[#0f2010] w-full max-w-[calc(100vw-45px)] sm:max-w-none overflow-x-auto">
                  {suite.tests.map((t, ti) => (
                    <div key={t} className={`flex items-start md:items-center gap-1.5 py-1 min-w-max ${ti < suite.tests.length - 1 ? "border-b border-[#0a1525]" : "border-none"}`}>
                      <span className="text-green-500 text-[10px] md:text-xs shrink-0 mt-0.5 md:mt-0">✓</span>
                      <span className="text-slate-500 text-[10px] md:text-xs shrink-0 mt-0.5 md:mt-0">{ti + 1}.</span>
                      <span className="text-slate-400 text-[10px] md:text-[12px]">{t}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* summary */}
        {done && (
          <div className="mt-3 p-3 bg-[#0f1f0f] border border-green-500/20 rounded-xl">
            <div className="text-green-500 font-bold text-xs md:text-sm">
              ✓ 100% passed, 0 failed out of {totalTests}
            </div>
            <div className="text-green-400/80 text-[10px] md:text-xs mt-1">
              Total (real) = 38.52s · {SUITES.length} suites · {totalTests} assertions
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
