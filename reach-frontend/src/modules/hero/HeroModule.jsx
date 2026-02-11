import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_SLIDES } from '../../core/constants/theme';
import { DisplayHeading } from '../../ui/base/Typography';
import { PortfolioCard } from '../../ui/features/PortfolioCard';

export const HeroModule = () => {
  const [index, setIndex] = useState(0);
  const current = HERO_SLIDES[index];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
      
      {/* Content Side: Presentation Logic */}
      <div className="flex-1 text-center lg:text-left z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "circOut" }}
          >
            <DisplayHeading 
              main={current.heading} 
              sub={current.subheading} 
              color={current.accent} 
            />
            <p className="mt-8 text-xl md:text-2xl font-medium text-slate-500 max-w-xl mx-auto lg:mx-0">
              {current.tagline} 
              <span className="ml-2 text-slate-900 border-b-2 border-slate-900 font-black cursor-pointer hover:text-[#FF8FAB] hover:border-[#FF8FAB] transition-all">
                Join now!
              </span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Visual Side: Portolio State */}
      <div className="relative shrink-0">
        <PortfolioCard {...current} />
        
        {/* Aesthetic Accent behind the Card */}
        <div 
          className="absolute -inset-4 -z-10 rounded-[3rem] blur-2xl opacity-30 transition-colors duration-1000"
          style={{ backgroundColor: current.accent }}
        />
      </div>
      
    </div>
  );
};