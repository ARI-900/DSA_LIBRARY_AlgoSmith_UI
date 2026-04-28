// File: src/pages/GraphPage.jsx

import Badge from "../components/ui/Badge";

export default function GraphPage() {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>◎</div>
      <h1 style={{ color: "#f1f5f9", fontSize: 28, fontWeight: 800, marginBottom: 10 }}>Graph</h1>
      <p style={{ color: "#64748b", fontSize: 16, marginBottom: 6 }}>This data structure is coming soon.</p>
      <p style={{ color: "#475569", fontSize: 14 }}>Planned: BFS, DFS, Dijkstra's algorithm, adjacency list representation.</p>
      <div style={{ marginTop: 24 }}><Badge color="#f59e0b">Coming Soon</Badge></div>
    </div>
  );
}
