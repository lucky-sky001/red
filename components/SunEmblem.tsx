import React from 'react';

interface SunEmblemProps {
  className?: string;
}

export const SunEmblem: React.FC<SunEmblemProps> = ({ className = "w-12 h-12" }) => {
  return (
    <div className={`${className} relative flex items-center justify-center rounded-full bg-[#000095] shadow-sm overflow-hidden`}>
      {/* 
         Visual Construction of Blue Sky with a White Sun (ROC Emblem Standard)
         ViewBox 0 0 100 100
         Center 50 50
      */}
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Blue Background (Blue Sky) - Standard Flag Blue */}
        <circle cx="50" cy="50" r="50" fill="#000095" />
        
        {/* White Sun Body (Disk) */}
        {/* Reduced radius to 17 to create a wider blue gap between disk and rays */}
        <circle cx="50" cy="50" r="17" fill="white" />
        
        {/* 12 Rays */}
        {/* 
           Geometry Logic:
           - 12 Rays, 30 degrees apart.
           - Rays are detached triangles (National Emblem Style).
           - Tip R = 44 (leaving padding from edge R=50)
           - Base R = 26 (leaving distinct gap from Disk R=17)
           - Ray Width: Tuned to allow blue gaps between rays.
        */}
        {[...Array(12)].map((_, i) => (
          <path
            key={i}
            /* 
               Triangle Ray:
               Tip: (50, 6) -> Top center, distance 44 from center (50-6=44)
               Base Level: y = 24 (Distance 26 from center 50-24=26)
               Base Width: x +/- 5 -> (45, 24) to (55, 24)
               
               This creates a sharp triangle with a clear gap from the center disk.
            */
            d="M50 6 L55 24 L45 24 Z"
            fill="white"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
      </svg>
    </div>
  );
};