// File: src/components/ui/SectionTitle.jsx

export default function SectionTitle({ children }) {
  return (
    <h2 className="text-slate-100 text-lg sm:text-xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-3.5 border-b border-slate-800 pb-2">
      {children}
    </h2>
  );
}
