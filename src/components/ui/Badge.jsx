// File: src/components/ui/Badge.jsx

export default function Badge({ children, color = "#3b82f6" }) {
  return (
    <span
      className="rounded-[5px] px-2 py-[1px] text-[10px] sm:text-[11px] font-semibold border whitespace-nowrap"
      style={{
        backgroundColor: `${color}22`,
        color,
        borderColor: `${color}44`,
      }}
    >
      {children}
    </span>
  );
}
