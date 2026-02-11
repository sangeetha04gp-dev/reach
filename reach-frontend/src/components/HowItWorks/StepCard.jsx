import React from 'react';

export const StepCard = ({ number, title, description, colorClass }) => (
  <div className="group relative bg-white border-[3px] border-slate-900 p-8 rounded-[2.5rem] shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
    <div className={`absolute -top-5 -left-5 w-12 h-12 ${colorClass} border-[3px] border-slate-900 rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]`}>
      <span className="text-white font-black italic">{number}</span>
    </div>
    <h3 className="text-xl font-black uppercase tracking-tighter mt-4 mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-500 text-sm font-medium leading-relaxed">{description}</p>
  </div>
);