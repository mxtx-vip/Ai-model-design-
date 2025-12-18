
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-silk bg-ink/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-slate-400 to-slate-100 rounded-full flex items-center justify-center">
              <span className="text-ink font-bold text-xs">EI</span>
            </div>
            <h1 className="text-lg font-serif-sc font-bold tracking-wider">ETHEREAL INK</h1>
          </div>
          <nav className="flex space-x-6 text-xs uppercase tracking-widest text-slate-400">
            <span className="hover:text-slate-100 cursor-pointer transition-colors">Project Planner</span>
            <span className="hover:text-slate-100 cursor-pointer transition-colors">LoRA Registry</span>
            <span className="hover:text-slate-100 cursor-pointer transition-colors">Library</span>
          </nav>
        </div>
      </header>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="border-t border-silk py-8 text-center text-slate-500 text-sm">
        <p className="font-serif-sc">Non-Official Fan Creation Project. For Personal Use Only.</p>
      </footer>
    </div>
  );
};
