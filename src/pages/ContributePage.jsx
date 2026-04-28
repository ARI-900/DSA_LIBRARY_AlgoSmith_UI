// File: src/pages/ContributePage.jsx

import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";
import { ADD_DS_CODE } from "../constants/contributeData";

export default function ContributePage() {
  return (
    <div className="animate-in fade-in duration-500 w-full overflow-hidden">
      <div className="bg-gradient-to-br from-slate-900 to-[#0f1f10] border border-slate-800 rounded-2xl py-6 px-5 md:p-8 mb-8 w-full max-w-full">
        <div className="flex items-center gap-2 mb-3">
          <Badge color="#22c55e">Open Source</Badge>
        </div>
        <h1 className="text-slate-50 text-2xl md:text-3xl font-extrabold m-0 mb-3 break-words">Contributing</h1>
        <p className="text-slate-400 text-sm md:text-[15px] m-0 leading-relaxed">
          AlgoSmith is designed to be extended. The architecture deliberately separates public API from implementation
          so that adding a new data structure never touches existing code. Here's everything you need to contribute.
        </p>
      </div>

      {/* Prerequisites */}
      <div className="w-full">
        <SectionTitle>Prerequisites</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 w-full">
          {[
            { tool: "CMake 3.20+",       why: "Build system. Automatically downloads GoogleTest via FetchContent.",         check: "cmake --version" },
            { tool: "MinGW-w64 / MSVC",  why: "C++ compiler with C++17 support. GCC 15 (MSYS2) confirmed working.",        check: "g++ --version" },
            { tool: "Git",               why: "Version control. Clone the repo and submit PRs.",                            check: "git --version" },
            { tool: "Ninja (optional)",  why: "Faster builds than MinGW Makefiles. Recommended but not required.",          check: "ninja --version" },
          ].map(p => (
            <div key={p.tool} className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-4 w-full flex flex-col h-full">
              <div className="text-slate-100 font-bold text-[13px] md:text-sm mb-1.5">{p.tool}</div>
              <p className="text-slate-500 text-xs m-0 mb-3 leading-[1.4] flex-1">{p.why}</p>
              <code className="text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded text-[10px] md:text-[11px] mt-auto self-start border border-indigo-500/20">{p.check}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Workflow */}
      <div className="mt-8 w-full">
        <SectionTitle>Contribution Workflow</SectionTitle>
        <div className="flex flex-col gap-3 pb-2 w-full">
          {[
            { step: "01", title: "Fork & Clone",    desc: `Fork the repository on GitHub, then:\ngit clone https://github.com/YOUR-USERNAME/DSA_LIBRARY.git\ncd DSA_LIBRARY` },
            { step: "02", title: "Create a Branch", desc: `git checkout -b feature/graph-adjacency-list\n# Use descriptive names: feature/, fix/, docs/` },
            { step: "03", title: "Build & Verify",  desc: `mkdir build && cd build\ncmake .. -G "MinGW Makefiles"\ncmake --build .\nctest --output-on-failure\n# All 93 existing tests must still pass before you add anything` },
            { step: "04", title: "Add Your Code",   desc: "See 'Adding a New Data Structure' below for the exact file checklist." },
            { step: "05", title: "Test Everything", desc: `# Run the full suite after your additions:\nctest --output-on-failure\n# Your new tests must pass. Existing tests must not regress.` },
            { step: "06", title: "Submit a PR",     desc: "Push your branch and open a Pull Request. Describe what you added, why, and paste your ctest output." },
          ].map(w => (
            <div key={w.step} className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 bg-[#0a0f1e] border border-slate-800 rounded-xl p-4 md:px-[18px] w-full">
              <div className="text-indigo-500 font-extrabold text-[20px] md:text-[22px] font-mono shrink-0 min-w-8">
                {w.step}
              </div>
              <div className="w-full overflow-hidden">
                <div className="text-slate-100 font-bold text-[13px] md:text-sm mb-2">{w.title}</div>
                <pre className="text-indigo-400 text-[10px] md:text-[12px] m-0 whitespace-pre-wrap font-mono leading-relaxed bg-[#050810] p-3 rounded-lg border border-slate-800 block w-full break-words">
                  {w.desc}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Adding DS */}
      <div className="mt-8 w-full">
        <SectionTitle>Adding a New Data Structure</SectionTitle>
        <p className="text-slate-500 text-xs md:text-[13px] mb-3 leading-relaxed">
          The architecture is built so you only touch 4 locations. The root <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded ml-1">CMakeLists.txt</code> does not need to change.
        </p>
        <CodeBlock code={ADD_DS_CODE} />
      </div>

      {/* Code Style */}
      <div className="mt-8 w-full">
        <SectionTitle>Code Style Rules</SectionTitle>
        <div className="flex flex-col gap-2 w-full">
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
            <div key={r.rule} className="flex flex-col md:flex-row gap-2 md:gap-3 py-2 md:py-2.5 px-3 md:px-[14px] bg-[#0a0f1e] border border-slate-800 rounded-lg w-full">
              <code className="text-indigo-400 text-[11px] md:text-xs shrink-0 w-full md:w-auto md:min-w-[200px] bg-indigo-500/5 px-2 py-1 rounded inline-block self-start border border-indigo-500/10 break-words">{r.rule}</code>
              <span className="text-slate-500 text-[11px] md:text-xs leading-relaxed mt-1 md:mt-0">{r.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
