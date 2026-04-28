// File: src/pages/SandboxPage.jsx

import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";
import { MAIN_CPP, CMAKE_WS, GPP_CMD, CMAKE_CMD } from "../constants/sandboxData";

export default function SandboxPage() {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg,#0f172a,#1a0f2e)", border: "1px solid #1e293b", borderRadius: 14, padding: "32px 28px", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Badge color="#f59e0b">Playground</Badge>
          <Badge color="#6366f1">user_workspace/</Badge>
        </div>
        <h1 style={{ color: "#f8fafc", fontSize: 30, fontWeight: 800, margin: "0 0 8px" }}>User Sandbox</h1>
        <p style={{ color: "#94a3b8", fontSize: 14, margin: 0, lineHeight: 1.7 }}>
          Your personal coding space inside the library. The actual folder in the repository is{" "}
          <code style={{ color: "#f59e0b" }}>user_workspace/</code> — it contains exactly two files:
          <code style={{ color: "#818cf8" }}> main.cpp</code> and{" "}
          <code style={{ color: "#818cf8" }}>CMakeLists.txt</code>.
          Edit <code style={{ color: "#818cf8" }}>main.cpp</code> freely without touching any library internals.
          The entire C++17 standard and all AlgoSmith classes are available to you out of the box.
        </p>
      </div>

      {/* What you can use */}
      <SectionTitle>What You Can Use</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, marginBottom: 24 }}>
        {[
          { icon: "📚", label: "Full C++17 Standard", desc: "STL containers, algorithms, iterators, lambdas, structured bindings, std::optional, fold expressions, if-constexpr, and everything else C++17 provides." },
          { icon: "⚙️", label: "AlgoSmith Library",   desc: "All stable data structures: LinkedList<T>, DoublyLinkedList<T>, BinarySearchTree<T>. Include with a single #include <algosmith/AlgoSmith.hpp>." },
          { icon: "🧩", label: "Any C++ Header",       desc: "<vector>, <map>, <queue>, <stack>, <unordered_map>, <algorithm>, <functional>, <thread>, <filesystem> — anything in the C++17 standard library." },
          { icon: "🔒", label: "Full Type Safety",     desc: "All templates, const correctness, noexcept specifications, and [[nodiscard]] attributes of the library are active in your workspace." },
        ].map(f => (
          <div key={f.label} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "16px" }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{f.icon}</div>
            <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 13, marginBottom: 6 }}>{f.label}</div>
            <p style={{ color: "#64748b", fontSize: 12, margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Workspace files */}
      <SectionTitle>Your Files — <code style={{ color: "#f59e0b", fontSize: 16 }}>user_workspace/</code></SectionTitle>

      <h3 style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
        📄 user_workspace/main.cpp <span style={{ color: "#334155", fontWeight: 400 }}>← write your code here</span>
      </h3>
      <CodeBlock code={MAIN_CPP} />

      <h3 style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, margin: "20px 0 6px" }}>
        📄 user_workspace/CMakeLists.txt <span style={{ color: "#334155", fontWeight: 400 }}>← already configured</span>
      </h3>
      <CodeBlock code={CMAKE_WS} />

      {/* How to run */}
      <SectionTitle>How to Compile & Run</SectionTitle>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16, marginBottom: 8 }}>
        <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <Badge color="#22c55e">Option 1</Badge>
            <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14 }}>Direct g++ compile</span>
          </div>
          <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 10px", lineHeight: 1.5 }}>
            Quick way — compile a single file directly without CMake. Good for fast iteration.
          </p>
          <CodeBlock code={GPP_CMD} />
        </div>
        <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <Badge color="#6366f1">Option 2</Badge>
            <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14 }}>CMake + Ninja (recommended)</span>
          </div>
          <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 10px", lineHeight: 1.5 }}>
            Standard way — builds the full project cleanly out-of-source.
          </p>
          <CodeBlock code={CMAKE_CMD} />
        </div>
      </div>

      {/* Why it matters */}
      <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: "20px 22px", marginTop: 20 }}>
        <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 14px" }}>💡 Why This Matters</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { icon: "🌐", title: "Cross-platform", desc: "CMake generates the correct build commands for Windows (MinGW/MSVC), Linux (GCC/Clang), and macOS automatically. The same cmake .. command works everywhere." },
            { icon: "📁", title: "Out-of-source builds", desc: "All compiled files (.o, .exe, CMakeCache.txt) go into build/ — your source tree stays completely clean. Delete build/ and start fresh anytime." },
            { icon: "⚡", title: "Ninja build speed", desc: 'Ninja is a fast, minimal build system. For a project this size it\'s not critical, but it\'s the industry habit — Google and LLVM both use it. cmake -G "Ninja" opts in.' },
          ].map(f => (
            <div key={f.title} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #0f172a" }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{f.icon}</span>
              <div>
                <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 13, marginBottom: 3 }}>{f.title}</div>
                <p style={{ color: "#64748b", fontSize: 12, margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Challenges */}
      <SectionTitle>Try These Challenges</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
        {[
          { level: "Beginner",      color: "#22c55e", task: "Implement a Stack using LinkedList<T>" },
          { level: "Beginner",      color: "#22c55e", task: "Reverse a DoublyLinkedList in-place" },
          { level: "Intermediate",  color: "#f59e0b", task: "Find the k-th element from tail in O(n)" },
          { level: "Intermediate",  color: "#f59e0b", task: "Check if a BST is balanced" },
          { level: "Advanced",      color: "#ef4444", task: "Implement LRU Cache using DoublyLinkedList + std::unordered_map" },
          { level: "Advanced",      color: "#ef4444", task: "Convert BST to a sorted doubly-linked list in-place" },
        ].map(c => (
          <div key={c.task} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 10, padding: "14px" }}>
            <Badge color={c.color}>{c.level}</Badge>
            <p style={{ color: "#94a3b8", fontSize: 13, margin: "8px 0 0", lineHeight: 1.5 }}>{c.task}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
