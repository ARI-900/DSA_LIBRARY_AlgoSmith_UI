// File: src/pages/SandboxPage.jsx

import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";
import { MAIN_CPP, CMAKE_WS, GPP_CMD, CMAKE_CMD } from "../constants/sandboxData";

export default function SandboxPage() {
  return (
    <div className="animate-in fade-in duration-500 w-full overflow-hidden">
      <div className="bg-gradient-to-br from-slate-900 to-[#1a0f2e] border border-slate-800 rounded-2xl py-6 px-5 md:p-8 mb-8 w-full max-w-full">
        <div className="flex items-center gap-2 mb-3">
          <Badge color="#f59e0b">Playground</Badge>
          <Badge color="#6366f1">user_workspace/</Badge>
        </div>
        <h1 className="text-slate-50 text-2xl md:text-3xl font-extrabold m-0 mb-3 break-words">User Sandbox</h1>
        <p className="text-slate-400 text-sm md:text-[15px] m-0 leading-relaxed">
          Your personal coding space inside the library. The actual folder in the repository is{" "}
          <code className="text-amber-500">user_workspace/</code> — it contains exactly two files:
          <code className="text-indigo-400 mx-1">main.cpp</code> and{" "}
          <code className="text-indigo-400">CMakeLists.txt</code>.
          Edit <code className="text-indigo-400">main.cpp</code> freely without touching any library internals.
          The entire C++17 standard and all AlgoSmith classes are available to you out of the box.
        </p>
      </div>

      {/* What you can use */}
      <div className="w-full">
        <SectionTitle>What You Can Use</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full">
          {[
            { icon: "📚", label: "Full C++17 Standard", desc: "STL containers, algorithms, iterators, lambdas, structured bindings, std::optional, fold expressions, if-constexpr, and everything else C++17 provides." },
            { icon: "⚙️", label: "AlgoSmith Library",   desc: "All stable data structures: LinkedList<T>, DoublyLinkedList<T>, BinarySearchTree<T>. Include with a single #include <algosmith/AlgoSmith.hpp>." },
            { icon: "🧩", label: "Any C++ Header",       desc: "<vector>, <map>, <queue>, <stack>, <unordered_map>, <algorithm>, <functional>, <thread>, <filesystem> — anything in the C++17 standard library." },
            { icon: "🔒", label: "Full Type Safety",     desc: "All templates, const correctness, noexcept specifications, and [[nodiscard]] attributes of the library are active in your workspace." },
          ].map(f => (
            <div key={f.label} className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-4 w-full">
              <div className="text-[22px] mb-2">{f.icon}</div>
              <div className="text-slate-100 font-bold text-[13px] md:text-sm mb-1.5">{f.label}</div>
              <p className="text-slate-500 text-xs m-0 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Workspace files */}
      <div className="w-full">
        <SectionTitle>Your Files — <code className="text-amber-500 text-sm md:text-base">user_workspace/</code></SectionTitle>

        <h3 className="text-slate-400 text-xs md:text-[13px] font-semibold mb-2 mt-4 flex flex-col md:flex-row md:items-center break-words">
          📄 user_workspace/main.cpp <span className="text-slate-600 font-normal md:ml-1 mt-1 md:mt-0 text-[10px] md:text-xs">← write your code here</span>
        </h3>
        <CodeBlock code={MAIN_CPP} />

        <h3 className="text-slate-400 text-xs md:text-[13px] font-semibold mb-2 mt-6 flex flex-col md:flex-row md:items-center break-words">
          📄 user_workspace/CMakeLists.txt <span className="text-slate-600 font-normal md:ml-1 mt-1 md:mt-0 text-[10px] md:text-xs">← already configured</span>
        </h3>
        <CodeBlock code={CMAKE_WS} />
      </div>

      {/* How to run */}
      <div className="mt-8 w-full">
        <SectionTitle>How to Compile & Run</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3 w-full">
          <div className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-4 md:p-[18px] w-full">
            <div className="flex flex-wrap items-center gap-2 mb-2 md:mb-3">
              <Badge color="#22c55e">Option 1</Badge>
              <span className="text-slate-100 font-bold text-[13px] md:text-sm shrink-0">Direct g++ compile</span>
            </div>
            <p className="text-slate-500 text-[11px] md:text-xs m-0 mb-3 leading-relaxed">
              Quick way — compile a single file directly without CMake. Good for fast iteration.
            </p>
            <CodeBlock code={GPP_CMD} />
          </div>
          <div className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-4 md:p-[18px] w-full">
            <div className="flex flex-wrap items-center gap-2 mb-2 md:mb-3">
              <Badge color="#6366f1">Option 2</Badge>
              <span className="text-slate-100 font-bold text-[13px] md:text-sm shrink-0">CMake + Ninja (recommended)</span>
            </div>
            <p className="text-slate-500 text-[11px] md:text-xs m-0 mb-3 leading-relaxed">
              Standard way — builds the full project cleanly out-of-source.
            </p>
            <CodeBlock code={CMAKE_CMD} />
          </div>
        </div>
      </div>

      {/* Why it matters */}
      <div className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-5 mt-6 w-full max-w-full">
        <h3 className="text-slate-100 font-bold text-sm md:text-[15px] m-0 mb-4 flex items-center">💡 Why This Matters</h3>
        <div className="flex flex-col gap-3 md:gap-2.5">
          {[
            { icon: "🌐", title: "Cross-platform", desc: "CMake generates the correct build commands for Windows (MinGW/MSVC), Linux (GCC/Clang), and macOS automatically. The same cmake .. command works everywhere." },
            { icon: "📁", title: "Out-of-source builds", desc: "All compiled files (.o, .exe, CMakeCache.txt) go into build/ — your source tree stays completely clean. Delete build/ and start fresh anytime." },
            { icon: "⚡", title: "Ninja build speed", desc: 'Ninja is a fast, minimal build system. For a project this size it\'s not critical, but it\'s the industry habit — Google and LLVM both use it. cmake -G "Ninja" opts in.' },
          ].map(f => (
            <div key={f.title} className="flex gap-3 md:gap-4 py-2 border-b border-slate-900/50 last:border-0 items-start">
              <span className="text-[18px] md:text-[20px] shrink-0 mt-0.5">{f.icon}</span>
              <div>
                <div className="text-slate-200 font-semibold text-xs md:text-[13px] mb-1">{f.title}</div>
                <p className="text-slate-500 text-[11px] md:text-xs m-0 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Challenges */}
      <div className="mt-8 w-full">
        <SectionTitle>Try These Challenges</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 w-full">
          {[
            { level: "Beginner",      color: "#22c55e", task: "Implement a Stack using LinkedList<T>" },
            { level: "Beginner",      color: "#22c55e", task: "Reverse a DoublyLinkedList in-place" },
            { level: "Intermediate",  color: "#f59e0b", task: "Find the k-th element from tail in O(n)" },
            { level: "Intermediate",  color: "#f59e0b", task: "Check if a BST is balanced" },
            { level: "Advanced",      color: "#ef4444", task: "Implement LRU Cache using DoublyLinkedList + std::unordered_map" },
            { level: "Advanced",      color: "#ef4444", task: "Convert BST to a sorted doubly-linked list in-place" },
          ].map(c => (
            <div key={c.task} className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-3.5 md:p-4 w-full">
              <Badge color={c.color}>{c.level}</Badge>
              <p className="text-slate-400 text-xs md:text-[13px] m-0 mt-2.5 leading-relaxed">{c.task}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
