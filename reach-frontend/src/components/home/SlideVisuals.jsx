import { motion } from 'framer-motion';
import { ImageCollage } from './ImageCollage';

export const SlideVisuals = ({ id, image1, image2, image3, image4, image5 }) => {
  // Common transition for a smooth, subtle float
  const floatTransition = (duration, delay = 0) => ({
    duration: duration,
    repeat: Infinity,
    repeatType: "reverse",
    ease: "easeInOut",
    delay: delay
  });

  return (
    <div className="hidden lg:flex justify-end items-center w-full h-[600px] relative">
      
      {/* Logic for 'common' - Unchanged */}
      {id === 'common' && (
        <div className="w-full">
          <ImageCollage img1={image1} img2={image2} img3={image3} img4={image4} img5={image5} />
        </div>
      )}

      {/* Logic for 'creator' - Subtle Floating */}
      {id === 'creator' && (
        <div className="relative flex justify-end w-full pr-10">
           {/* Back Image: Slower, smaller float */}
           <motion.div 
             animate={{ y: [0, 8, 0] }}
             transition={floatTransition(5)}
             whileHover={{ scale: 1.02 }}
             className="w-72 h-[380px] bg-white rounded-3xl overflow-hidden shadow-2xl border-8 border-white -rotate-3 mt-5 -mr-16 z-10"
           >
             <img src={image1} className="w-full h-full object-cover" alt="Creator" />
           </motion.div>

           {/* Front Image: Faster, larger float */}
           <motion.div 
             animate={{ y: [0, -12, 0] }}
             transition={floatTransition(4, 0.5)}
             whileHover={{ scale: 1.03, rotate: 0 }}
             className="w-72 h-[380px] bg-white rounded-3xl overflow-hidden shadow-2xl border-8 border-white rotate-3 z-20"
           >
             <img src={image2} className="w-full h-full object-cover" alt="Creator" />
           </motion.div>
        </div>
      )}

      {/* Logic for 'brand' - Subtle Floating */}
      {id === 'brand' && (
          <div className="relative flex justify-end w-full pr-10 gap-6">
           {/* Blue Border: Moves slightly down */}
           <motion.div 
             animate={{ y: [0, 10, 0] }}
             transition={floatTransition(6)}
             whileHover={{ y: 5 }}
             className="w-120 h-[280px] bg-white rounded-3xl overflow-hidden shadow-2xl border-8 border-blue-500 -mr-10 mt-10 -rotate-2 z-10"
           >
             <img src={image1} className="w-full h-full object-cover" alt="Brand 1" />
           </motion.div>

           {/* Pink Border: Moves slightly up */}
           <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={floatTransition(5, 0.2)}
             whileHover={{ scale: 1.02, rotate: 0 }}
             className="w-150 h-[380px] bg-white rounded-3xl overflow-hidden shadow-2xl border-8 border-pink-500 rotate-2 z-20"
           >
             <img src={image2} className="w-full h-full object-cover" alt="Brand 2" />
           </motion.div>
          </div>
      )}
    </div>
  );
};