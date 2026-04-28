// File: src/components/ui/SectionTitle.jsx

export default function SectionTitle({ children }) {
  return (
    <h2
      style={{
        color: "#f1f5f9",
        fontSize: 20,
        fontWeight: 700,
        margin: "32px 0 14px",
        borderBottom: "1px solid #1e293b",
        paddingBottom: 8,
      }}
    >
      {children}
    </h2>
  );
}
