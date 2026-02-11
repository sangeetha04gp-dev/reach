import React, { use } from 'react';
import { motion } from 'framer-motion';
import meetingImage from '../../assets/images/common/meeting.avif';
import portfolioImage from '../../assets/images/common/portfolio.jpg';
import analtyicsImage from '../../assets/images/common/analytics.avif';
import trackImage from '../../assets/images/common/track.avif';
import userImage from '../../assets/images/common/user.avif';

import { 
  UserCircle, 
  ShoppingBag, 
  LayoutDashboard, 
  CheckCircle2, 
  MessageSquare, 
  ShieldCheck, 
  Zap 
} from 'lucide-react';

const features = [
  { 
    id: 1, 
    tag: '#SHOWCASE',
    title: "Creator Portfolio Hub", 
    desc: "A centralized space to showcase your best work and metrics to potential partners.",
    image: portfolioImage,
    color: "#FF007A",
    icon: <UserCircle size={28} />
  },
  { 
    id: 2, 
    tag: '#MARKETPLACE',
    title: "Brand Deal Marketplace", 
    desc: "Browse and apply for exclusive partnership opportunities tailored to your niche.",
    image: meetingImage,
    color: "#0F172A",
    icon: <ShoppingBag size={28} />
  },
  { 
    id: 3, 
    tag: '#TRACKING',
    title: "Smart Application Tracking", 
    desc: "Monitor the status of your proposals from submission to contract signing.",
    image: analtyicsImage,
    color: "#00D1FF",
    icon: <LayoutDashboard size={28} />
  },
  { 
    id: 4, 
    tag: '#WORKFLOW',
    title: "Work Submission & Approval", 
    desc: "Streamlined workflow for sending drafts and getting final sign-off from brands.",
    image: trackImage,
    color: "#FF007A",
    icon: <CheckCircle2 size={28} />
  },
  { 
    id: 5, 
    tag: '#MESSAGING',
    title: "Instant Creator–Brand Messaging", 
    desc: "Real-time communication tools to negotiate deals and discuss project details.",
    image: userImage,
    color: "#0F172A",
    icon: <MessageSquare size={28} />
  },
  { 
    id: 6, 
    tag: '#LEGAL',
    title: "Auto-Generated Contracts", 
    desc: "Protect your rights with industry-standard contracts generated automatically.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80",
    color: "#00D1FF",
    icon: <ShieldCheck size={28} />
  },
  { 
    id: 7, 
    tag: '#FINANCE',
    title: "Instant Secure Payments", 
    desc: "Get paid the moment work is approved via our integrated escrow system.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80",
    color: "#FF007A",
    icon: <Zap size={28} />
  }
];

export const Features = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-32 overflow-hidden ">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        
        {/* Header - Styled to match SlideContent.jsx */}
        <div className="mb-40 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[2px] w-12 bg-[#FF007A]" />
            <span className="text-sm font-bold tracking-[0.4em] text-[#FF007A] uppercase">
              Core Ecosystem
            </span>
          </motion.div>
          <h2 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.85] tracking-tighter">
            TOOLS FOR THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007A] to-[#00D1FF]">
              MODERN COLLABORATION
            </span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="flex flex-col gap-48">
          {features.map((feature, index) => (
            <div 
              key={feature.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center`}
            >
              {/* Text Content */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={index % 2 !== 0 ? 'lg:order-2' : 'lg:order-1'}
              >
                <div className="flex items-baseline gap-4 mb-8">
                  <span className="text-6xl font-black text-slate-100">0{index + 1}</span>
                  <span className="text-xs font-black tracking-widest text-slate-400 uppercase">
                    {feature.tag}
                  </span>
                </div>
                
                <h3 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-8 leading-[1.1]">
                  {feature.title}
                </h3>
                
                <p className="text-xl lg:text-2xl text-slate-500 leading-relaxed mb-10 font-medium">
                  {feature.desc}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-5 bg-slate-900 text-white font-bold rounded-full text-xs tracking-[0.2em] uppercase transition-shadow hover:shadow-2xl hover:shadow-slate-300"
                >
                  Explore Feature
                </motion.button>
              </motion.div>

              {/* Visuals - High Polish Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`${index % 2 !== 0 ? 'lg:order-1' : 'lg:order-2'} relative`}
              >
                {/* Background Shadow Effect */}
                <div 
                  className="absolute -inset-6 rounded-[2rem] opacity-[0.08] blur-3xl transition-all duration-700"
                  style={{ backgroundColor: feature.color }}
                />

                <div className="relative group">
                  {/* Image Frame */}
                  <div className="relative z-10 overflow-hidden rounded-[1.5rem] aspect-[4/3] shadow-2xl relative z-10 border border-white/20 bg-slate-50">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover object center transition-transform duration-1000 group-hover:scale-110"
                    />
                    
                    {/* Glassmorphism Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/60 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Floating Icon Badge */}
                  <motion.div 
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-8 -right-8 z-20 bg-white p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-50 flex items-center justify-center text-slate-900"
                    style={{ color: feature.color }}
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Geometric Decoration */}
                  <div 
                    className="absolute -top-10 -left-10 w-32 h-32 rounded-full border-2 border-dashed opacity-20 animate-[spin_20s_linear_infinite]"
                    style={{ borderColor: feature.color }}
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};