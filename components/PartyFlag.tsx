import React from 'react';

interface PartyFlagProps {
  className?: string;
}

export const PartyFlag: React.FC<PartyFlagProps> = ({ className = "w-24 h-16" }) => {
  return (
    <div className={`${className} relative inline-block shadow-sm ring-1 ring-black/10`}>
      {/* 
        Republic of China (Taiwan) National Flag 
        Standard Ratio: 3:2
        Background: Red (Wholly Red Earth)
        Canton (Top-Left 1/4): Blue (Blue Sky)
        Canton Center: White Sun
      */}
      <svg viewBox="0 0 960 640" className="w-full h-full" preserveAspectRatio="none">
        {/* Wholly Red Earth */}
        <rect width="960" height="640" fill="#FE0000" />
        
        {/* Blue Sky (Canton) - 1/4 of the size */}
        <rect width="480" height="320" fill="#000095" />
        
        {/* White Sun */}
        <g transform="translate(240, 160)">
          {/* 
             Sun Geometry Matching refined SunEmblem.tsx
             Scale factor approx 3.2 from 100x100 coord system
             Disk R ~ 54 (17 * 3.2)
             Ray Tip R ~ 140 (44 * 3.2)
             Ray Base R ~ 83 (26 * 3.2)
             Ray Width ~ 32
          */}
          
          {/* Center Disk */}
          <circle cx="0" cy="0" r="54" fill="white" />
          
          {/* 12 Rays */}
          {[...Array(12)].map((_, i) => (
            <path
              key={i}
              /* 
                 Triangle Ray Geometry scaled up
                 Tip at y = -140
                 Base at y = -83
                 Base Width +/- 16 (Width 32)
              */
              d="M0 -140 L16 -83 L-16 -83 Z" 
              fill="white"
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};