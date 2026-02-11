import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideContent } from './SlideContent';
import { SlideVisuals } from './SlideVisuals';

// Asset Imports
import prImage from '../../assets/images/common/PR.jpg';
import modelImage from '../../assets/images/common/model.jpg';
import ugcImage from '../../assets/images/common/ugc.jpg';
import ugcImage2 from '../../assets/images/common/ugc2.jpg';
import ugcImage3 from '../../assets/images/common/branding.jpg';
import creatorImage from '../../assets/images/creator/creator_person.jpg';
import creatorPerson from '../../assets/images/creator/creator_collective.jpg';
import model from '../../assets/images/brand/model.jpg';
import brandImage from '../../assets/images/brand/brand.png';

const slides = [
  {
    id: 'common',
    tag: '#CONNECT',
    title: "Where Brands and Creators meet their each other",
    image1: modelImage,
    image2: ugcImage3,
    image3: prImage,
    image4: ugcImage,
    image5: ugcImage2,
    buttons: [
      { label: "I'm a Creator", variant: 'magenta', path: '/signup?role=CREATOR' },
      { label: "I'm a Brand", variant: 'cyan', path: '/signup?role=BRAND' }
    ],
    perks: ["Instant Matching", "Secure Contracts", "Real-time Analytics"],
  },
  {
    id: 'creator',
    tag: '#CREATOR STUDIO',
    image1: creatorImage,
    image2: creatorPerson,
    title: "Level up your influence with elite partnerships",
    buttons: [{ label: "Join as Creator", variant: 'magenta' }],
    perks: ["High-ticket deals", "Creative Freedom"],
  },
  {
    id: 'brand',
    tag: '#BRAND PORTAL',
    image1: model,
    image2: brandImage,
    title: "Scale your reach with authentic voices",
    buttons: [{ label: "Join as Brand", variant: 'cyan' }],
    perks: ["Vetted Talent", "Automated Workflows"],
  }
];

export const HomeHero = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // ARROW KEY NAVIGATION FIX
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full bg-[#FAF9F6]">
      
      <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-10 lg:pt-20 md-pb-20 pb-30">
        {/* Main Relative Container */}
        <div className="max-w-7xl mx-auto w-full px-8 lg:px-12 relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 w-full items-start gap-12 lg:gap-20"
            >
              {/* Left Column */}
              <div className="order-2 lg:order-1">
                <SlideContent slide={slides[current]} />
              </div>

              {/* Right Column */}
              <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                <SlideVisuals 
                  id={slides[current].id} 
                  image1={slides[current].image1} 
                  image2={slides[current].image2}
                  image3={slides[current].image3}
                  image4={slides[current].image4}
                  image5={slides[current].image5}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* STABLE NAVIGATION: Moved inside the container but outside AnimatePresence */}
          <div className="absolute bottom-4 left-8 lg:left-12 flex gap-4 items-center z-30">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="group py-2 focus:outline-none"
              >
                <div className={`h-[4px] rounded-full transition-all duration-500 
                  ${current === i ? 'w-12 bg-slate-900' : 'w-4 bg-slate-300 group-hover:bg-slate-400'}`} 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Decorative Background Blur */}
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-[#FF007A] rounded-full blur-[120px] opacity-10 -z-10" />
        <div className="absolute bottom-[10%] right-[5%] w-[30rem] h-[30rem] bg-[#00D1FF] rounded-full blur-[150px] opacity-10 -z-10" />
      </section>
    </div>
  );
};
