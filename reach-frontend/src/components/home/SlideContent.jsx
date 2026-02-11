import React from 'react';
import { Link } from 'react-router-dom';

export const SlideContent = ({ slide }) => {
  const alignmentClass = slide.id === 'common' ? 'mt-24' : 'mt-22';

  return (
    <div className={`z-10 transition-all duration-300 ${alignmentClass}`}>
      {/* Tagline */}
      <span className="mb-4 block">
        <span className="font-black tracking-[0.4em] text-[14px] uppercase 
                        bg-gradient-to-r from-[#FF007A] via-[#8B45FF] to-[#00D1FF] 
                        bg-clip-text text-transparent inline-block
                        drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          {slide.tag}
        </span>
      </span>
      
      {/* Dynamic Title */}
      <h1 className="text-4xl lg:text-6xl font-serif italic text-black leading-[1.1] mb-8 max-w-xl">
        {slide.title.split(' ').map((word, i) => (
          <span key={i} className={word.toLowerCase() === 'each' ? 'text-[#FF007A] font-black not-italic' : ''}>
            {word}{' '}
          </span>
        ))}
      </h1>

      {/* Button Group */}
      <div className="flex gap-4 mb-10">
        {slide.buttons.map((btn, i) => {
          // Determine the role for the URL
          const role = btn.label.toLowerCase().includes('creator') ? 'CREATOR' : 'BRAND';
          
          // Style Mapping
          const magentaStyle = 'bg-[#FF007A] text-white hover:bg-[#e6006e] shadow-lg shadow-[#FF007A]/20';
          const cyanStyle = 'bg-[#33E0FF] text-white hover:bg-[#00D1FF] shadow-lg shadow-[#33E0FF]/20';
          const defaultStyle = 'bg-[#1E293B] text-white hover:bg-black';

          return (
            <Link 
              key={i} 
              to={`/signup?role=${role}`} 
              className={`px-8 py-3 uppercase tracking-widest text-[9px] font-bold rounded-full transition-all duration-300 text-center min-w-[160px]
                ${btn.variant === 'magenta' ? magentaStyle : ''}
                ${btn.variant === 'cyan' ? cyanStyle : ''}
                ${!['magenta', 'cyan'].includes(btn.variant) ? defaultStyle : ''}
              `}
            >
              {btn.label}
            </Link>
          );
        })}
      </div>

      {/* Perks Section (Only for common slide) */}
        <div className="flex items-center gap-6 border-t border-slate-100 pt-8">
          {slide.perks.map((perk, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-[#00D1FF]" />
              <span className="text-[12px] font-bold uppercase text-slate-400 tracking-widest">
                {perk}
              </span>
            </div>
          ))}
        </div>
    </div>
  );
};