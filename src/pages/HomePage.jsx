// File: src/pages/HomePage.jsx

import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";
import GTestPanel from "../components/features/GTestPanel";
import { INSTALL_CODE, QUICK_START, FEATURES } from "../constants/homeData";

export default function HomePage({ setPage }) {
  return (
    <div className="animate-in fade-in duration-500 block w-full px-1 sm:px-0">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl px-5 py-8 md:px-10 md:py-14 text-center mb-10 w-full overflow-hidden">
        <div className="text-4xl md:text-5xl mb-2">⚙️</div>
        <h1 className="text-[28px] sm:text-3xl md:text-[42px] font-extrabold text-slate-50 mt-0 mb-3 tracking-tight break-words">AlgoSmith</h1>
        <p className="text-slate-400 text-[13px] sm:text-sm md:text-base m-0 mb-3 max-w-[560px] mx-auto leading-relaxed">
          A professional C++ data structures library built to industry standards —
          modern C++17, CMake build system, full test coverage, and a clean
          <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded ml-1 whitespace-nowrap text-xs sm:text-sm">namespace algosmith</code> API.
        </p>
        <p className="text-slate-500 text-[11px] sm:text-[13px] m-0 mb-8 mx-auto">
          Drop it into any project with<br className="sm:hidden" />
          <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded sm:ml-1 mt-1 sm:mt-0 inline-block text-[10px] sm:text-xs">#include &lt;algosmith/AlgoSmith.hpp&gt;</code>
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setPage("sll")}
            className="w-full sm:w-auto bg-gradient-to-br from-indigo-500 to-indigo-400 text-white border-none rounded-lg px-6 py-3 sm:py-2.5 text-sm font-semibold cursor-pointer hover:shadow-lg hover:shadow-indigo-500/20 transition-all active:scale-95"
          >
            Get Started →
          </button>
          <a
            href="https://github.com/your-username/DSA_LIBRARY" target="_blank" rel="noreferrer"
            className="w-full sm:w-auto bg-white/5 text-slate-200 border border-slate-700/50 hover:bg-white/10 rounded-lg px-6 py-3 sm:py-2.5 text-sm font-semibold no-underline inline-flex justify-center items-center gap-2 transition-all active:scale-95"
          >
            ★ GitHub
          </a>
        </div>
      </div>

      {/* Badges */}
      <div className="flex gap-2 flex-wrap mb-10 justify-center w-full">
        {[
          ["C++17", "#6366f1"], ["CMake 3.20+", "#22c55e"], ["93 Tests", "#f59e0b"], ["Header-only", "#06b6d4"],
          ["Rule of Five", "#ec4899"], ["Zero Deps", "#8b5cf6"], ["Win · Lin · Mac", "#64748b"]
        ].map(([l, c]) => <Badge key={l} color={c}>{l}</Badge>)}
      </div>

      {/* Features */}
      <SectionTitle>Features</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full">
        {FEATURES.map(f => (
          <div key={f.title} className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-4 md:p-5 hover:border-slate-700 transition-colors w-full">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-slate-100 font-bold justify-start text-[13px] md:text-sm mb-1.5">{f.title}</div>
            <p className="text-slate-500 text-xs m-0 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Data Structures */}
      <SectionTitle>Data Structures</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-5 mb-10 w-full">
        {[
          { id: "sll", icon: "→", title: "Singly LinkedList", desc: "O(1) head & tail insert. Rule of Five. Exception-safe.", tag: "Stable" },
          { id: "dll", icon: "↔", title: "Doubly LinkedList", desc: "O(1) tail delete via prev. Bidirectional traversal.", tag: "Stable" },
          { id: "bst", icon: "⊤", title: "Binary Search Tree", desc: "4 traversals, min/max, remove (3 cases), height, full Rule of Five.", tag: "Stable" },
          { id: "graph", icon: "◎", title: "Graph", desc: "BFS, DFS, shortest path — coming soon.", tag: "Soon", soon: true },
        ].map(({ id, icon, title, desc, tag, soon }) => (
          <div
            key={id} onClick={() => !soon && setPage(id)}
            className={`bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 transition-all duration-200 w-full
              ${soon ? "cursor-default opacity-50" : "cursor-pointer hover:border-indigo-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/5 group"}`}
          >
            <div className="text-2xl md:text-3xl mb-2">{icon}</div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`text-slate-100 font-bold text-[14px] md:text-[15px] ${soon ? "" : "group-hover:text-indigo-400 transition-colors"}`}>{title}</span>
              <Badge color={soon ? "#64748b" : "#22c55e"}>{tag}</Badge>
            </div>
            <p className="text-slate-500 text-xs md:text-[13px] m-0 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Test Panel */}
      <SectionTitle>Test Coverage</SectionTitle>
      <p className="text-slate-500 text-xs sm:text-[13px] mb-4 leading-relaxed max-w-full overflow-hidden text-ellipsis w-full">
        All 93 methods covered. Click Run to replay 
        <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded mx-1 hidden sm:inline-block">ctest</code>
        result, 0 fails.
      </p>
      <div className="w-full">
         <GTestPanel />
      </div>

      <div className="mt-8 md:mt-10 w-full overflow-hidden">
        <SectionTitle>Installation</SectionTitle>
        <CodeBlock code={INSTALL_CODE} />
      </div>

      <div className="mt-8 md:mt-10 w-full overflow-hidden">
        <SectionTitle>Quick Start</SectionTitle>
        <CodeBlock code={QUICK_START} />
      </div>
    </div>
  );
}
