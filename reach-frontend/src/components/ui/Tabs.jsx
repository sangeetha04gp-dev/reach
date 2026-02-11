import { motion } from 'framer-motion';

export const ReachTabs = ({ activeTab, onChange, tabs }) => {
  const isCreator = activeTab === 'CREATOR';
  // Standard Reach brand colors
  const activeColor = isCreator ? '#FF3399' : '#33E0FF';

  return (
    <div className="flex bg-slate-100/80 p-1.5 rounded-2xl relative border border-slate-200/50 shadow-inner">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            type="button" // Prevents accidental form submission
            onClick={() => onChange(tab.id)}
            className={`flex-1 py-3 text-[11px] font-black uppercase tracking-[0.2em] relative z-10 transition-colors duration-500 ${
              isActive ? 'text-white' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
      
      <motion.div
        className="absolute inset-y-1.5 rounded-xl shadow-lg"
        initial={false}
        animate={{
          // Use 0% for the first tab and 50% for the second tab
          x: isCreator ? '0%' : '100%', 
          backgroundColor: activeColor,
          boxShadow: `0 4px 15px ${isCreator ? 'rgba(255, 51, 153, 0.4)' : 'rgba(51, 224, 255, 0.4)'}`,
        }}
        style={{
            width: 'calc(50% - 6px)', // Adjusting width to fit perfectly inside the padding
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 30 
        }}
      />
    </div>
  );
};