// File: src/components/ui/Badge.jsx

export default function Badge({ children, color = "#3b82f6" }) {
  return (
    <span
      style={{
        background: color + "22",
        color,
        border: `1px solid ${color}44`,
        borderRadius: 5,
        padding: "1px 8px",
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}
