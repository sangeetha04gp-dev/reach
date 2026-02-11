import React from 'react';
import { motion } from 'framer-motion';

// Replace with your actual paths
import teamImg from '../assets/images/common/collab.jpg';
import brandingImg from '../assets/images/common/brand.jpg';
import social from '../assets/images/common/social.jpg';
import growth from '../assets/images/common/growth.jpg';
import { Footer } from '../components/layout/Footer';

const AboutPage = () => {
  const floatAnim = (delay = 0) => ({
    initial: { y: 0 },
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: delay
      }
    }
  });

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-32 selection:bg-[#00D1FF]/30">
      
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-8 lg:px-12 mb-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#FF007A] font-black tracking-[0.4em] text-[15px] uppercase mb-6 block">
              Inside Reach
            </span>
            <h1 className="text-5xl lg:text-7xl font-serif italic text-black leading-[1.1] mb-10">
              Redefining how stories are <span className="text-[#00D1FF]">told</span> and shared.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              Reach is a data-driven ecosystem where premium brands and elite creators synchronize to build high-converting content at scale.
            </p>
          </motion.div>

          {/* Right Side: Hashtag, Heart, and Image */}
          <div className="relative">
            

            {/* Pulsing Heart Animation */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-10 lg:right-20 bg-white p-4 rounded-full shadow-2xl z-30"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#FF007A" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>

            {/* Hero Image */}
            <motion.div 
              {...floatAnim(0)}
              className="relative z-10 w-full max-w-md mx-auto"
            >
              <div className="absolute inset-0 border-2 border-[#00D1FF] rounded-3xl translate-x-4 translate-y-4" />
              <div className="relative z-20 overflow-hidden rounded-3xl border-[10px] border-white shadow-2xl bg-white aspect-[4/5]">
                <img 
                  src={social} 
                  alt="Reach Hero" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM/SOLUTION */}
      <section className="max-w-7xl mx-auto px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
        <div className="relative">
          <div className="relative h-[500px] w-full">
            <motion.div 
              {...floatAnim(0.5)}
              className="absolute top-0 left-0 w-2/3 h-[350px] bg-white rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white -rotate-6 z-10"
            >
              <img src={brandingImg} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Reach Analytics" />
            </motion.div>
            
            <motion.div 
              {...floatAnim(0)}
              className="absolute bottom-0 right-0 w-2/3 h-[400px] bg-white rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white rotate-3 z-20"
            >
              <img src={teamImg} className="w-full h-full object-cover" alt="Creator Studio" />
            </motion.div>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-4xl font-serif italic text-black">Why Reach?</h2>
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p>
              In a world saturated with "noise," brands struggle to find creators who actually move the needle. Meanwhile, talented creators lose hours to admin work and contract negotiations.
            </p>
            <p>
              <span className="text-[#FF007A] ">Reach</span> eliminates the friction. We’ve built a centralized hub that automates workflows, ensures secure payments, and provides real-time ROI tracking.
            </p>
            <p className="text-black font-bold italic border-l-4 border-[#FF007A] pl-6 py-2">
              "Our goal is to make professional collaboration as simple as a single click, allowing creativity to remain the priority."
            </p>
          </div>
        </div>
      </section>

      {/* 4. REACH PILLARS */}
      <section className="bg-slate-900 rounded-[3rem] mx-4 lg:mx-8 p-12 lg:p-24 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl lg:text-5xl font-serif italic mb-20 text-center lg:text-left">
            The Reach <span className="text-[#00D1FF]">Standard</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <motion.div whileHover={{ y: -10 }} className="space-y-6">
              <div className="w-12 h-1 bg-[#FF007A]" />
              <h3 className="text-xl font-bold uppercase tracking-widest text-[#FF007A]">Vetted Excellence</h3>
              <p className="text-slate-400 leading-relaxed">
                We don't just accept everyone. Reach is home to a curated community of creators and brands that meet our rigorous standards for quality and professionalism.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="space-y-6">
              <div className="w-12 h-1 bg-[#00D1FF]" />
              <h3 className="text-xl font-bold uppercase tracking-widest text-[#00D1FF]">Smart Matching</h3>
              <p className="text-slate-400 leading-relaxed">
                Our proprietary algorithm goes beyond follower counts, analyzing audience sentiment and brand affinity to ensure every partnership is a perfect fit.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="space-y-6">
              <div className="w-12 h-1 bg-white" />
              <h3 className="text-xl font-bold uppercase tracking-widest">Total Security</h3>
              <p className="text-slate-400 leading-relaxed">
                From automated escrows to digital rights management, Reach provides the legal and financial safety net that the modern creator economy deserves.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="absolute -top-20 -left-20 w-[30rem] h-[30rem] bg-[#00D1FF] rounded-full blur-[150px] opacity-10" />
      </section>
      <Footer/>
    </div>
  );
};

export default AboutPage;