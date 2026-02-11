import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-[#FAF9F6] py-8 px-8 lg:px-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-4">
          <span className="text-2xl font-serif italic text-black">Reach</span>
          <span className="w-8 h-[1px] bg-[#00D1FF]" />
          <span className="text-[10px] font-black tracking-[0.4em] uppercase text-slate-400">
            © 2026
          </span>
        </div>

        {/* Center: The Attribution (Styled like your Hero span) */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-black tracking-[0.3em] text-[10px] uppercase">
            Designed and Developed by
          </span>
          <span className="text-lg font-serif italic text-black border-b border-[#FF007A]">
            Sangeetha G 
          </span>
        </div>

        {/* Right: Accented Links */}
        <div className="flex gap-6">
          <a href="#" className="text-[10px] font-black tracking-[0.3em] uppercase text-black hover:text-[#00D1FF] transition-colors">
            Instagram
          </a>
          <a href="#" className="text-[10px] font-black tracking-[0.3em] uppercase text-black hover:text-[#FF007A] transition-colors">
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
};