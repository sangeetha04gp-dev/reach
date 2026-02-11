export const Brand = ({ logo = "R", name = "each" }) => (
  <div className="flex items-center group cursor-pointer">
    {/* The R Logo: Large, Italic, Magenta */}
    <span className="text-5xl font-serif italic font-light text-[#FF007A] leading-none transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
      {logo}
    </span>
    
    <div className="flex flex-col ml-1">
      {/* The 'each': Bold, White, All-caps for readability */}
      <span className="text-xl font-medium tracking-[0.3em] text-[#1E293B] uppercase leading-none font-sans">
        {name}
      </span>
    </div>
  </div>
);