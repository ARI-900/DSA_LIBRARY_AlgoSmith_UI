// File: src/pages/GraphPage.jsx

import Badge from "../components/ui/Badge";

export default function GraphPage() {
  return (
    <div className="text-center py-16 px-4 md:py-20 md:px-5 w-full animate-in fade-in duration-300">
      <div className="text-5xl md:text-[64px] mb-4 md:mb-5">◎</div>
      <h1 className="text-slate-100 text-2xl md:text-[28px] font-extrabold mb-2 md:mb-3">Graph</h1>
      <p className="text-slate-500 text-sm md:text-base mb-1.5 md:mb-2">This data structure is coming soon.</p>
      <p className="text-slate-600 text-xs md:text-sm">Planned: BFS, DFS, Dijkstra's algorithm, adjacency list representation.</p>
      <div className="mt-5 md:mt-6">
        <Badge color="#f59e0b">Coming Soon</Badge>
      </div>
    </div>
  );
}
