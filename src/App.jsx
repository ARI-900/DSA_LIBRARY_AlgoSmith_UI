// File: src/App.jsx

import { useState, useRef, useEffect } from "react";
import { NAV } from "./constants/navData";
import { DS_PAGES } from "./data/dsData";
import Badge from "./components/ui/Badge";
import HomePage from "./pages/HomePage";
import DSPage from "./pages/DSPage";
import GraphPage from "./pages/GraphPage";
import SandboxPage from "./pages/SandboxPage";
import ContributePage from "./pages/ContributePage";
import Footer from "./components/ui/Footer";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
    setIsMobileMenuOpen(false); // Close mobile menu on page change
  }, [page]);

  const current = NAV.find(n => n.id === page);

  return (
    <div className="flex h-[100dvh] bg-[#020817] text-slate-200 font-sans overflow-hidden w-full relative">
      
      {/* Mobile Top Header (Hamburger) */}
      <div className="md:hidden absolute top-0 left-0 w-full h-[52px] bg-[#0a0f1e]/90 backdrop-blur-md border-b border-slate-800 z-20 flex items-center justify-between px-4">
        <div 
          className="flex items-center gap-2 cursor-pointer transition-opacity active:opacity-70"
          onClick={() => setPage("home")}
        >
          <span className="text-lg">⚙️</span>
          <span className="font-extrabold text-sm text-slate-50 tracking-tight">AlgoSmith</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-slate-300 hover:text-white p-2 rounded-md active:bg-white/10 transition-colors focus:outline-none flex items-center justify-center"
        >
          <span className="text-xl leading-none">{isMobileMenuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile Sidebar Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed inset-y-0 left-0 z-40 w-64 md:w-[230px] shrink-0 bg-[#0a0f1e] border-r border-slate-800 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:relative md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        {/* Desktop Logo */}
        <div className="p-5 pb-4 border-b border-slate-800 hidden md:block shrink-0">
          <div 
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setPage("home")}
          >
            <span className="text-[22px]">⚙️</span>
            <span className="font-extrabold text-[17px] text-slate-50 tracking-tight">AlgoSmith</span>
          </div>
          <div className="text-slate-500 text-[11px] mt-1 pl-8 font-medium">v1.0.0 · C++17</div>
        </div>

        {/* Mobile Sidebar Header */}
        <div className="md:hidden p-4 border-b border-slate-800 bg-[#070b14] flex items-center justify-between">
           <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Navigation</span>
           <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-500 hover:text-slate-300 p-1">✕</button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-2.5 py-3 overflow-y-auto w-full custom-scrollbar">
          {/* Library Section */}
          <div className="text-slate-500 text-[10px] font-bold tracking-widest uppercase px-2 pt-2.5 sm:pt-2 pb-2">
            Library
          </div>
          <div className="flex flex-col gap-0.5">
            {NAV.filter(n => ["home", "sll", "dll", "bst", "graph"].includes(n.id)).map(({ id, label, icon, soon }) => (
              <button
                key={id}
                onClick={() => !soon && setPage(id)}
                className={`w-full text-left flex items-center gap-2.5 px-2.5 py-2 sm:py-[9px] rounded-lg border-none transition-all outline-none ${
                  page === id 
                    ? "bg-indigo-500/10 text-indigo-400 font-semibold" 
                    : soon 
                      ? "text-slate-600 cursor-default" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 cursor-pointer font-medium"
                }`}
              >
                <span className="text-[15px] w-[18px] text-center flex-shrink-0">{icon}</span>
                <span className="flex-1 text-[13px] md:text-[13px] truncate">{label}</span>
                {soon && <Badge color="#64748b">Soon</Badge>}
                {page === id && <span className="text-indigo-500 text-base font-bold ml-1">›</span>}
              </button>
            ))}
          </div>

          {/* Developer Section */}
          <div className="text-slate-500 text-[10px] font-bold tracking-widest uppercase px-2 pt-6 sm:pt-4 pb-2">
            Developer
          </div>
          <div className="flex flex-col gap-0.5">
            {NAV.filter(n => ["sandbox", "contribute"].includes(n.id)).map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setPage(id)}
                className={`w-full text-left flex items-center gap-2.5 px-2.5 py-2 sm:py-[9px] rounded-lg border-none cursor-pointer transition-all outline-none ${
                  page === id 
                    ? "bg-indigo-500/10 text-indigo-400 font-semibold" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 font-medium"
                }`}
              >
                <span className="text-[15px] w-[18px] text-center flex-shrink-0">{icon}</span>
                <span className="flex-1 text-[13px] md:text-[13px] truncate">{label}</span>
                {page === id && <span className="text-indigo-500 text-base font-bold ml-1">›</span>}
              </button>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 md:px-[18px] md:py-3 border-t border-slate-800 shrink-0 bg-[#070b14] md:bg-transparent">
          <a
            href="https://github.com/your-username/DSA_LIBRARY" target="_blank" rel="noreferrer"
            className="text-slate-500 hover:text-slate-300 text-xs text-decoration-none flex items-center gap-1.5 transition-colors"
          >
            ★ <span className="underline underline-offset-2 md:no-underline">View on GitHub</span>
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main 
        ref={contentRef} 
        className="flex-1 overflow-x-hidden overflow-y-auto w-full pt-[68px] md:pt-8 px-4 sm:px-6 md:px-8 lg:px-12 pb-10 scroll-smooth relative"
      >
        <div className="max-w-[860px] mx-auto w-full">
          {/* Breadcrumb / Top Bar */}
          <div className="text-slate-500 text-[11px] md:text-xs mb-4 md:mb-5 flex items-center gap-1.5 overflow-hidden whitespace-nowrap">
            <span 
              className="cursor-pointer text-slate-400 hover:text-slate-200 font-medium transition-colors truncate" 
              onClick={() => setPage("home")}
            >
              AlgoSmith
            </span>
            {page !== "home" && (
              <>
                <span className="text-slate-600 shrink-0">/</span>
                <span className="text-indigo-400 font-semibold truncate shrink-0">{current?.label}</span>
              </>
            )}
          </div>

          <div className="w-full relative">
            {page === "home"       && <HomePage setPage={setPage} />}
            {page === "sll"        && <DSPage data={DS_PAGES.sll} />}
            {page === "dll"        && <DSPage data={DS_PAGES.dll} />}
            {page === "bst"        && <DSPage data={DS_PAGES.bst} />}
            {page === "graph"      && <GraphPage />}
            {page === "sandbox"    && <SandboxPage />}
            {page === "contribute" && <ContributePage />}
          </div>
          <Footer setPage={setPage} />
        </div>
      </main>
    </div>
  );
}
