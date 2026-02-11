import React from 'react';
import { motion } from 'framer-motion';

const MarketplaceTicker = () => {
  const deals = ["PR DROP: L'OREAL", "CAMPAIGN: NIKE CREW", "NEW DEAL: $1,500", "VETTED CREATOR JOINED", "REACH HUB LIVE"];

  return (
    <div className="relative z-20 -mt-10 md:-mt-16 mb-20">
      <div className="bg-slate-900 py-6 border-y-[4px] border-slate-900 overflow-hidden flex whitespace-nowrap rotate-[-1.5deg] shadow-[0px_10px_40px_rgba(0,0,0,0.15)]">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center"
        >
          {[...deals, ...deals].map((deal, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-2 h-2 bg-[#00D1FF] rounded-full" />
              <span className="text-white font-black uppercase tracking-[0.4em] text-[10px]">
                {deal}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MarketplaceTicker;