import React from 'react';

export const PageAtmosphere = ({ children, showShapes = true }) => {
  return (
    // min-h-screen allows the background to expand as you scroll
    // relative + z-0 ensures the shapes stay behind the form
    <div className="relative min-h-screen w-full bg-[#FAFBFF] overflow-x-hidden">
      {showShapes && (
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Cyan Glow Top Left */}
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#33E0FF]/10 blur-[120px] rounded-full" />
          {/* Pink Glow Bottom Right */}
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FF3399]/10 blur-[150px] rounded-full" />
        </div>
      )}
      
      {/* Content wrapper must be relative to sit above shapes */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};