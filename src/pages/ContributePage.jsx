// File: src/pages/ContributePage.jsx

import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";
import { ADD_DS_CODE } from "../constants/contributeData";

export default function ContributePage() {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg,#0f172a,#0f1f10)", border: "1px solid #1e293b", borderRadius: 14, padding: "32px 28px", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Badge color="#22c55e">Open Source</Badge>
        </div>
        <h1 style={{ color: "#f8fafc", fontSize: 30, fontWeight: 800, margin: "0 0 8px" }}>Contributing</h1>
        <p style={{ color: "#94a3b8", fontSize: 14, margin: 0, lineHeight: 1.7 }}>
          AlgoSmith is designed to be extended. The architecture deliberately separates public API from implementation
          so that adding a new data structure never touches existing code. Here's everything you need to contribute.
        </p>
      </div>

      {/* Prerequisites */}
      <SectionTitle>Prerequisites</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 12, marginBottom: 8 }}>
        {[
          { tool: "CMake 3.20+",       why: "Build system. Automatically downloads GoogleTest via FetchContent.",         check: "cmake --version" },
          { tool: "MinGW-w64 / MSVC",  why: "C++ compiler with C++17 support. GCC 15 (MSYS2) confirmed working.",        check: "g++ --version" },
          { tool: "Git",               why: "Version control. Clone the repo and submit PRs.",                            check: "git --version" },
          { tool: "Ninja (optional)",  why: "Faster builds than MinGW Makefiles. Recommended but not required.",          check: "ninja --version" },
        ].map(p => (
          <div key={p.tool} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "14px" }}>
            <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{p.tool}</div>
            <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 8px", lineHeight: 1.4 }}>{p.why}</p>
            <code style={{ color: "#818cf8", fontSize: 11 }}>{p.check}</code>
          </div>
        ))}
      </div>

      {/* Workflow */}
      <SectionTitle>Contribution Workflow</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 8 }}>
        {[
          { step: "01", title: "Fork & Clone",    desc: `Fork the repository on GitHub, then:\ngit clone https://github.com/YOUR-USERNAME/DSA_LIBRARY.git\ncd DSA_LIBRARY` },
          { step: "02", title: "Create a Branch", desc: `git checkout -b feature/graph-adjacency-list\n# Use descriptive names: feature/, fix/, docs/` },
          { step: "03", title: "Build & Verify",  desc: `mkdir build && cd build\ncmake .. -G "MinGW Makefiles"\ncmake --build .\nctest --output-on-failure\n# All 93 existing tests must still pass before you add anything` },
          { step: "04", title: "Add Your Code",   desc: "See 'Adding a New Data Structure' below for the exact file checklist." },
          { step: "05", title: "Test Everything", desc: `# Run the full suite after your additions:\nctest --output-on-failure\n# Your new tests must pass. Existing tests must not regress.` },
          { step: "06", title: "Submit a PR",     desc: "Push your branch and open a Pull Request. Describe what you added, why, and paste your ctest output." },
        ].map(w => (
          <div key={w.step} style={{ display: "flex", gap: 16, background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "16px 18px" }}>
            <div style={{ color: "#6366f1", fontWeight: 800, fontSize: 22, fontFamily: "monospace", flexShrink: 0, minWidth: 32 }}>{w.step}</div>
            <div>
              <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{w.title}</div>
              <pre style={{ color: "#818cf8", fontSize: 12, margin: 0, whiteSpace: "pre-wrap", fontFamily: "monospace", lineHeight: 1.6 }}>{w.desc}</pre>
            </div>
          </div>
        ))}
      </div>

      {/* Adding DS */}
      <SectionTitle>Adding a New Data Structure</SectionTitle>
      <p style={{ color: "#64748b", fontSize: 13, marginBottom: 12, lineHeight: 1.6 }}>
        The architecture is built so you only touch 4 locations. The root <code style={{ color: "#818cf8" }}>CMakeLists.txt</code> does not need to change.
      </p>
      <CodeBlock code={ADD_DS_CODE} />

      {/* Code Style */}
      <SectionTitle>Code Style Rules</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { rule: "#pragma once",              desc: "Use pragma once in every header and .tpp file. No #ifndef guards." },
          { rule: "namespace algosmith { }",   desc: "Wrap everything in the algosmith namespace. No global declarations." },
          { rule: "nullptr, not NULL",         desc: "Use nullptr everywhere. NULL is a C legacy — it is not used in this codebase." },
          { rule: "Rule of Five",              desc: "Any class that owns raw pointers must implement: destructor, copy ctor, move ctor, copy assign, move assign." },
          { rule: "Exceptions, not -1",        desc: "Destructive methods throw std::out_of_range on invalid input. Never return sentinel values like -1." },
          { rule: "[[nodiscard]]",             desc: "All accessor methods that return a value must be marked [[nodiscard]]." },
          { rule: "noexcept where safe",       desc: "Mark methods noexcept if they genuinely cannot throw (e.g. isEmpty(), getSize(), move operations)." },
          { rule: "No bits/stdc++.h",          desc: "Never include <bits/stdc++.h>. Include only the specific headers you need." },
          { rule: "No using namespace std",    desc: "Never use 'using namespace std' inside a header or .tpp file. Use std:: explicitly." },
          { rule: "Trailing _ on members",     desc: "Private member variables use trailing underscore: head_, size_, root_. Consistent with the existing codebase." },
        ].map(r => (
          <div key={r.rule} style={{ display: "flex", gap: 12, padding: "10px 14px", background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 9 }}>
            <code style={{ color: "#818cf8", fontSize: 12, flexShrink: 0, minWidth: 200 }}>{r.rule}</code>
            <span style={{ color: "#64748b", fontSize: 12, lineHeight: 1.5 }}>{r.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
