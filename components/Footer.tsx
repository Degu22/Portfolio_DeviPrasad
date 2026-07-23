'use client';

import React from 'react';
import { ArrowUp, Terminal, Heart, Cloud } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050816] border-t border-slate-800/80 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left side brand & copyright */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <div className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-sky-400" />
            <span className="font-heading font-bold text-white text-lg tracking-tight">
              {PERSONAL_INFO.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 font-sans">
            © {new Date().getFullYear()} All rights reserved. Designed & Developed by{' '}
            <span className="text-sky-400 font-medium">{PERSONAL_INFO.name}</span>.
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span className="px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-800">Next.js</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-800">TypeScript</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-800">Tailwind CSS</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-800">Framer Motion</span>
        </div>

        {/* Right side Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-sky-500/50 text-slate-400 hover:text-sky-400 transition-all duration-300 shadow-md group"
          aria-label="Back to top"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
