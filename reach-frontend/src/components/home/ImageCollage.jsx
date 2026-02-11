import { motion } from 'framer-motion';

export const ImageCollage = ({ img1, img2, img3, img4, img5 }) => {
  return (
    // Increased height to 600px to allow vertical spread
    <div className="relative w-full h-[600px] flex items-center justify-center">
      
      {/* 1. THE MAIN ANCHOR (Center - Highest Z-index) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="z-50 w-60 h-80 bg-white rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-[6px] border-white"
      >
        <img src={img1} className="w-full h-full object-cover" alt="Focus" />
      </motion.div>

      {/* 2. TOP LEFT (Pushed further out) */}
      <motion.div 
        initial={{ opacity: 0, x: 0, y: 0 }}
        animate={{ opacity: 1, x: -160, y: -120 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="absolute z-30 w-36 h-48 bg-white rounded-xl overflow-hidden shadow-xl border-4 border-white rotate-[-8deg]"
      >
        <img src={img2} className="w-full h-full object-cover" alt="TopLeft" />
      </motion.div>

      {/* 3. BOTTOM RIGHT (Pushed further out) */}
      <motion.div 
        initial={{ opacity: 0, x: 0, y: 0 }}
        animate={{ opacity: 1, x: 160, y: 120 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute z-40 w-36 h-48 bg-white rounded-xl overflow-hidden shadow-xl border-4 border-white rotate-[10deg]"
      >
        <img src={img3} className="w-full h-full object-cover" alt="BottomRight" />
      </motion.div>

      {/* 4. TOP RIGHT (Far Edge) */}
      <motion.div 
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: 190, y: -90 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute z-9 w-44 h-56 bg-slate-50 rounded-xl overflow-hidden shadow-lg border-2 border-slate-100 rotate-[5deg]"
      >
        <img src={img4} className="w-full h-full object-cover opacity-90" alt="TopRight" />
      </motion.div>

      {/* 5. BOTTOM LEFT (Far Edge) */}
      <motion.div 
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: -180, y: 100 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute z-10 w-44 h-56 bg-slate-50 rounded-xl overflow-hidden shadow-lg border-2 border-slate-100 rotate-[-12deg]"
      >
        <img src={img5} className="w-full h-full object-cover opacity-90" alt="BottomLeft" />
      </motion.div>

      {/* Background Decorative Elements to fill the gaps */}
      <div className="absolute w-[500px] h-[350px] bg-slate-50/50 rounded-full blur-3xl -z-10" />
    </div>
  );
};