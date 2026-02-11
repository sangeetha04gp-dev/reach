import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StepCard } from '../components/HowItWorks/StepCard';
import { Footer } from '../components/layout/Footer';

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('creator');

  const reachFlow = {
    creator: [
      { id: "01", title: "Join & Polish", desc: "Register and complete your professional identity. Sync socials and build a high-conversion portfolio.", color: "bg-[#FF007A]" },
      { id: "02", title: "The Deal Board", desc: "Browse the live board. Filter through PR drops, major Campaigns, and Collabs tailored to your niche.", color: "bg-[#00D1FF]" },
      { id: "03", title: "Apply & Pitch", desc: "Apply to roles with one click. Send a custom pitch and track your application status in real-time.", color: "bg-[#FF007A]" },
      { id: "04", title: "Direct DM Hub", desc: "Once a brand shows interest, jump into the DM. Discuss creative briefs and finalize terms securely.", color: "bg-[#00D1FF]" },
      { id: "05", title: "Submit & Track", desc: "Upload your content directly. Track the approval workflow from draft to live status.", color: "bg-[#FF007A]" },
      { id: "06", title: "Credit & Cash", desc: "Upon work completion, Reach points and money are credited instantly to your secure wallet.", color: "bg-[#00D1FF]" }
    ],
    brand: [
      { id: "01", title: "Brand Entry", desc: "Register your brand profile. Complete your identity to build trust within the creator ecosystem.", color: "bg-[#00D1FF]" },
      { id: "02", title: "Post a Deal", desc: "Launch PR gifted roles, paid Campaigns, or long-term Collabs. Define your deliverables and budget.", color: "bg-[#FF007A]" },
      { id: "03", title: "Applied Dashboard", desc: "Manage applicants in one place. View creator portfolios, metrics, and pitches on your dedicated dashboard.", color: "bg-[#00D1FF]" },
      { id: "04", title: "Search & Invite", desc: "Don't wait. Use advanced search to find creators and send a Personal DM to invite them to your deal.", color: "bg-[#FF007A]" },
      { id: "05", title: "Work Management", desc: "Review submitted work, request edits, and track all active creator content in a centralized pipeline.", color: "bg-[#00D1FF]" },
      { id: "06", title: "Escrow Release", desc: "Approve the final work and release payments. Automated credits ensure a friction-less partnership.", color: "bg-[#FF007A]" }
    ]
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto pb-10">
        
        {/* HEADER SECTION */}
        <header className="mb-24 flex flex-col md:flex-row justify-between items-start gap-12 relative ml-15">
          
          {/* LEFT: TITLE */}
          <div className="flex-1">
            <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-slate-900 leading-[0.8]">
              The <span className="text-[#FF007A]">Reach</span> <br /> 
              <span className="italic font-serif text-[#00D1FF] lowercase">ecosystem.</span>
            </h1>
            
            <p className="max-w-md text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-12 leading-loose">
              A professional-grade flow designed for <br/> 
              vetted creators and scaling brands.
            </p>
          </div>

          {/* RIGHT: AESTHETIC ANIMATED ORB & TOGGLE */}
          <div className="flex flex-col items-end gap-12 md:mt-4 mr-10">
            
            {/* AESTHETIC COMPONENT: Animated Floating Hub */}
            <div className="relative w-48 h-32 flex items-center justify-center">
              {/* Floating Background Glow */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3] 
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute w-32 h-32 bg-[#00D1FF] blur-[50px] rounded-full"
              />
              
              {/* The "Global" Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 bg-white border-[3px] border-slate-900 p-4 rounded-3xl shadow-[8px_8px_0px_0px_#FF007A] flex flex-col items-center"
              >
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] mb-1">Network Live</span>
                <div className="flex gap-1">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="w-1.5 h-1.5 bg-[#00D1FF] rounded-full animate-pulse" />
                   ))}
                </div>
              </motion.div>

              {/* Rotating Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute w-40 h-40 border border-dashed border-slate-300 rounded-full"
              />
            </div>

            {/* PERSONA SWITCHER */}
            <div className="inline-flex bg-white border-[3px] border-slate-900 p-1.5 rounded-2xl shadow-[8px_8px_0px_0px_#0F172A] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all cursor-pointer">
              {['creator', 'brand'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeTab === tab 
                      ? 'bg-slate-900 text-white' 
                      : 'text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* STEPS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          <AnimatePresence mode="wait">
            {reachFlow[activeTab].map((step, index) => (
              <motion.div
                key={`${activeTab}-${step.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <StepCard 
                  number={step.id}
                  title={step.title}
                  description={step.desc}
                  colorClass={step.color}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* BOTTOM CTA SECTION */}
        <div className="mt-20 p-12 bg-slate-900 rounded-[3.5rem] border-[4px] border-[#00D1FF] relative overflow-hidden shadow-[20px_20px_0px_0px_#FF007A]">
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left">
                <h2 className="text-5xl font-black text-white uppercase tracking-tighter">Start your <br/> <span className="text-[#00D1FF] italic font-serif">Reach</span> today.</h2>
              </div>
              <button className="mt-8 md:mt-0 bg-white text-slate-900 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_#00D1FF] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                Sign Up Now!
              </button>
           </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default HowItWorks;