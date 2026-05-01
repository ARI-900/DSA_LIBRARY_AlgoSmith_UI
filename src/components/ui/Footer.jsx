// File: src/components/ui/Footer.jsx

import React from 'react';

export default function Footer({ setPage }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-slate-800 pt-16 pb-8 bg-[#020817]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 px-4 md:px-0">
        {/* Brand Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-mono font-bold text-indigo-500 tracking-tighter">
            &lt;AlgoSmith /&gt;
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            A minimalist yet powerful data structures library for C++ developers, prioritizing RAII, memory safety, and comprehensive test coverage for production-grade software.
          </p>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-bold tracking-widest uppercase">
             Live Project
          </div>
        </div>

        {/* Navigation Section */}
        <div className="space-y-6">
          <h3 className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">
            Navigation
          </h3>
          <ul className="space-y-3">
            <li>
              <button 
                onClick={() => setPage('home')}
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => setPage('sll')}
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors cursor-pointer"
              >
                Singly Linked List
              </button>
            </li>
            <li>
              <button 
                onClick={() => setPage('dll')}
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors cursor-pointer"
              >
                Doubly Linked List
              </button>
            </li>
            <li>
              <button 
                onClick={() => setPage('bst')}
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors cursor-pointer"
              >
                Binary Search Tree
              </button>
            </li>
          </ul>
        </div>

        {/* Connect Section */}
        <div className="space-y-6">
          <h3 className="text-[10px] font-bold text-slate-500 tracking-widest uppercase md:text-left">
            Connect with Developer
          </h3>
          <div className="md:text-left">
            <p className="text-slate-400 text-sm">
              Developed by <span className="font-mono text-slate-100 font-bold">Arijit Chowdhury</span>
            </p>
          </div>
          <div className="flex justify-start gap-4 pt-2">
            <a href="https://github.com/ARI-900" target='_blank' className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800 transition-all group">
              <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/arijit-chowdhury-9a9174280?utm_source=share_via&utm_content=profile&utm_medium=member_android" target='_blank' className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800 transition-all group">
              <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#" className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800 transition-all group">
              <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar Section */}
      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 px-4 md:px-0">
        <div className="text-slate-500 text-xs md:text-[13px] font-mono">
          © {currentYear} AlgoSmith. All rights reserved.
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Systems Operational
          </div>
          <a href="#" className="text-slate-500 hover:text-indigo-400 transition-colors">Privacy Policy</a>
          <a href="#" className="text-slate-500 hover:text-indigo-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
