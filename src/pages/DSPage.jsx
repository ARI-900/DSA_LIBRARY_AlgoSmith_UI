// File: src/pages/DSPage.jsx

import { useState } from "react";
import Badge from "../components/ui/Badge";
import SectionTitle from "../components/ui/SectionTitle";
import CodeBlock from "../components/ui/CodeBlock";

export default function DSPage({ data }) {
  const [activeEx, setActiveEx] = useState(0);

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-full overflow-hidden box-border">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 border border-slate-800 py-6 px-4 md:p-8 rounded-2xl mb-8 w-full max-w-full overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <Badge color="#22c55e">Stable</Badge>
          <Badge color="#6366f1">C++17</Badge>
        </div>
        <h1 className="text-slate-50 text-2xl md:text-3xl font-extrabold m-0 mb-1.5 break-words">{data.title}</h1>
        <code className="text-indigo-400 text-xs md:text-[15px] break-all">{data.subtitle}</code>
        <div className="my-4 max-w-full overflow-hidden">
          <CodeBlock code={data.include} />
        </div>
        <p className="text-slate-400 text-xs md:text-sm m-0 leading-relaxed whitespace-pre-wrap">{data.description}</p>
      </div>

      <SectionTitle>Complexity Reference</SectionTitle>
      <div className="overflow-x-auto mb-4 -mx-4 px-4 md:mx-0 md:px-0 w-screen md:w-full">
        <div className="min-w-max md:min-w-0">
          <table className="w-full border-collapse text-[11px] md:text-[13px]">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800">
                {["Method", "Time", "Space", "Note"].map(h => (
                  <th key={h} className="px-3 md:px-3.5 py-2 md:py-2.5 text-left text-slate-500 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.complexity.map((r, i) => (
                <tr key={i} className={`border-b border-slate-900/50 ${i % 2 === 0 ? "bg-[#0a0f1e]" : "bg-transparent"}`}>
                  <td className="px-3 md:px-3.5 py-2 md:py-2.5 text-indigo-400 font-mono text-[10px] md:text-[13px]">{r.method}</td>
                  <td className="px-3 md:px-3.5 py-2 md:py-2.5"><Badge color="#22c55e">{r.time}</Badge></td>
                  <td className="px-3 md:px-3.5 py-2 md:py-2.5"><Badge color="#06b6d4">{r.space}</Badge></td>
                  <td className="px-3 md:px-3.5 py-2 md:py-2.5 text-slate-500 text-[10px] md:text-xs min-w-[120px] whitespace-normal">
                    {r.note || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 w-full max-w-full">
        <SectionTitle>API Reference</SectionTitle>
        {data.methods.map(group => (
          <div key={group.group} className="mb-6 w-full">
            <h3 className="text-indigo-400 text-[10px] md:text-xs font-bold tracking-widest uppercase m-0 mb-3">
              {group.group}
            </h3>
            {group.items.map((item, i) => (
              <div key={i} className="bg-[#0a0f1e] border border-slate-800 rounded-xl p-3 md:p-4 mb-2 md:mb-3 w-full">
                <code className="text-slate-200 text-[11px] md:text-[13px] block mb-2 break-all">{item.sig}</code>
                <p className="text-slate-400 text-[11px] md:text-[13px] m-0 leading-relaxed">{item.desc}</p>
                {item.throws && (
                  <p className="text-red-400 text-[10px] md:text-xs m-0 mt-2 flex flex-col md:flex-row items-start lg:items-center gap-1 md:gap-1.5">
                    <span className="shrink-0 font-semibold">⚠ Throws:</span> <code className="text-red-300 break-words">{item.throws}</code>
                  </p>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-8 w-full max-w-full">
        <SectionTitle>Examples</SectionTitle>
        <div className="flex gap-2 flex-wrap mb-4 shrink-0 overflow-x-auto pb-2 scrollbar-hide">
          {data.examples.map((ex, i) => (
            <button
              key={i} onClick={() => setActiveEx(i)}
              className={`rounded-lg px-3 py-1.5 md:px-3.5 whitespace-nowrap text-[11px] md:text-[13px] cursor-pointer transition-all duration-200 border ${
                activeEx === i 
                  ? "bg-indigo-500 text-white border-indigo-500" 
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-300"
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>
        <div className="w-full">
          <CodeBlock code={data.examples[activeEx].code} />
        </div>
      </div>
    </div>
  );
}
