import React, { useState, useEffect } from 'react';
import { fetchKMTHistory } from './services/geminiService';
import { HistoricalEra } from './types';
import { TimelineCard } from './components/TimelineCard';
import { SunEmblem } from './components/SunEmblem';
import { PartyFlag } from './components/PartyFlag';

const App: React.FC = () => {
  const [history, setHistory] = useState<HistoricalEra[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        setLoading(true);
        const data = await fetchKMTHistory();
        setHistory(data.history);
      } catch (err) {
        setError("无法载入历史资料，请检查 API Key 或稍后再试。");
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen relative font-sans selection:bg-red-600 selection:text-white overflow-x-hidden bg-slate-50">
      
      {/* 
        ======== BACKGROUND LAYER ========
        Architectural Caisson Ceiling (SVG) 
        Refined for realistic CKS Memorial Hall Proportions & True Colors
      */}
      <div className="fixed inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
        
        {/* Static Noise Texture for Matte Finish (Stone/Paper feel) */}
        <div className="absolute inset-0 opacity-[0.35] z-10 mix-blend-multiply" style={{ filter: 'url(#noiseFilter)' }}></div>
        <svg className="invisible w-0 h-0">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch"/>
            <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.5 0"/>
          </filter>
        </svg>

        {/* Rotating Geometric Caisson */}
        <div className="absolute w-[180vmax] h-[180vmax] animate-[spin_360s_linear_infinite] origin-center flex items-center justify-center">
            <svg viewBox="0 0 1000 1000" className="w-full h-full">
              <defs>
                 <radialGradient id="ceilingGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#e2e8f0" stopOpacity="1"/>
                 </radialGradient>
              </defs>

              {/* Base Background */}
              <rect width="1000" height="1000" fill="url(#ceilingGrad)" />

              {/* 
                 Complex Octagonal Grid - Mimicking CKS Memorial Hall
                 Stroke color is subtle grey for white plaster look
              */}
              <g transform="translate(500, 500)" stroke="#94a3b8" strokeWidth="1.5" fill="none">
                 
                 {/* 
                   Outer Beams (The distinct white squares/octagons)
                   Real CKS ceiling has multiple tiers of octagons.
                 */}
                 {[460, 420, 380, 340, 300, 260, 220, 180, 140].map((r, i) => (
                    <polygon 
                      key={`tier-${i}`}
                      points={Array.from({length: 8}).map((_, k) => {
                        const angle = (k * 45 + 22.5) * (Math.PI / 180);
                        return `${r * Math.cos(angle)},${r * Math.sin(angle)}`;
                      }).join(' ')}
                      strokeWidth={i % 2 === 0 ? 2.5 : 1} // Alternating beam thickness
                      strokeOpacity={0.4 + (i * 0.05)}
                      fill={i % 2 === 0 ? "#ffffff" : "transparent"} // Fill lighter beams
                      fillOpacity="0.3"
                    />
                 ))}

                 {/* Diagonal Beams radiating from center */}
                 {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                   <line 
                    key={`beam-${i}`}
                    x1={120 * Math.cos(deg * Math.PI / 180)} 
                    y1={120 * Math.sin(deg * Math.PI / 180)} 
                    x2={500 * Math.cos(deg * Math.PI / 180)} 
                    y2={500 * Math.sin(deg * Math.PI / 180)} 
                    stroke="#94a3b8"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                   />
                 ))}

                 {/* 
                    CENTER EMBLEM (The Focus)
                    High Opacity Blue for True Color Effect
                 */}
                 <g transform="scale(0.85)">
                    {/* Blue Sky Field - VIBRANT REAL BLUE (#000095) */}
                    {/* Increased opacity to 0.85 to make it look like the real flag color */}
                    <circle r="130" fill="#000095" fillOpacity="0.85" />
                    <circle r="125" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.3" fill="none"/>

                    {/* White Sun - 12 Rays */}
                    {/* Geometry matches refined SunEmblem.tsx style */}
                    <g fill="white" fillOpacity="0.95">
                        {/* Center Disk */}
                        <circle r="44" /> {/* Ratio ~ 1/3 of blue field */}

                        {/* Rays */}
                        {[...Array(12)].map((_, i) => (
                          <path
                            key={i}
                            /* 
                               Tip at 115
                               Base at 68 (Clear Gap from 44)
                               Width 26
                            */
                            d="M0 -115 L13 -68 L-13 -68 Z"
                            transform={`rotate(${i * 30})`}
                          />
                        ))}
                    </g>
                 </g>
              </g>
            </svg>
        </div>

        {/* Vignette Overlay for focus, lighter center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(248,250,252,0.5)_50%,#f8fafc_100%)]"></div>
      </div>

      {/* Hero Header */}
      <header className="relative w-full py-32 px-4 flex flex-col items-center justify-center text-center overflow-hidden bg-[#000095] z-10 shadow-2xl">
        
        {/* Subtle Gradient Overlay for richness */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none"></div>
        
        {/* Architectural Grid overlay in header (subtle) */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="z-10 flex flex-col items-center animate-fade-in-down relative">
          {/* Emblem */}
          <div className="relative mb-10 group cursor-pointer perspective-1000">
            <div className="absolute inset-0 bg-white blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
            <SunEmblem className="w-40 h-40 relative z-10 shadow-2xl bg-[#000095] rounded-full ring-4 ring-white/30 transform transition-transform duration-700 group-hover:rotate-180" />
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-[0.2em] mb-8 drop-shadow-xl">
            中國國民黨
          </h1>
          
          <div className="flex items-center gap-6 mb-10">
             <div className="h-[1px] w-20 bg-white/50"></div>
             <h2 className="text-xl md:text-2xl font-light text-blue-100 tracking-[0.5em] uppercase drop-shadow-md font-serif">
                歷史演變與發展
             </h2>
             <div className="h-[1px] w-20 bg-white/50"></div>
          </div>

          <p className="mt-4 text-blue-50/90 text-base md:text-lg max-w-2xl font-medium leading-loose font-serif italic border-l-2 border-red-500/80 pl-6 text-left backdrop-blur-sm bg-white/5 py-4 pr-6 rounded-r shadow-inner">
            "从兴中会的革命星火，到现代台湾的民主轨迹。<br/>
            探索百年政党在青天白日满地红旗帜下的历史篇章。"
          </p>
        </div>

        {/* Bottom Red Accent Line */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#000095] via-[#fe0000] to-[#000095]"></div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-32 max-w-5xl relative z-20 -mt-16">
        
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 bg-white/90 backdrop-blur-md rounded-xl shadow-xl space-y-6 mt-8 border border-white">
            <div className="relative">
               <div className="w-16 h-16 border-4 border-slate-200 border-t-[#000095] rounded-full animate-spin"></div>
            </div>
            <p className="text-slate-600 font-serif tracking-[0.2em]">正在翻閱歷史檔案...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-600 text-red-800 px-8 py-6 rounded shadow-lg mt-8">
            <p className="font-bold text-lg mb-2">載入錯誤</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="relative pt-8">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-10 bottom-0 w-[2px] bg-slate-400/50 md:-translate-x-1/2 rounded-full backdrop-blur-sm"></div>

            {history.map((era, index) => (
              <TimelineCard 
                key={era.id || index}
                era={era}
                index={index}
                isExpanded={expandedId === era.id}
                onToggle={() => handleToggle(era.id)}
              />
            ))}

            {/* Footer Quote Area */}
            <div className="mt-40 flex flex-col items-center justify-center space-y-12 relative">
              <div className="group relative transform hover:scale-105 transition-transform duration-700">
                <div className="absolute -inset-6 bg-white/60 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition duration-1000"></div>
                <PartyFlag className="w-64 h-40 relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded ring-4 ring-white" />
              </div>
              
              <div className="text-center space-y-6 relative z-10">
                <div className="inline-block relative px-12 py-4 bg-white/40 backdrop-blur-sm rounded-lg border border-white/50 shadow-sm">
                   <h3 className="font-serif text-5xl md:text-6xl tracking-[0.3em] text-[#000095] font-bold drop-shadow-sm">
                    天下為公
                   </h3>
                   <div className="mt-4 w-16 h-1 bg-red-600 mx-auto"></div>
                </div>
                <p className="text-slate-600 text-base tracking-[0.5em] uppercase font-bold font-serif">
                  The World is for All
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1a2e] text-slate-300 py-20 relative overflow-hidden border-t-4 border-red-800 z-10">
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
          <div className="flex items-center gap-8 mb-10 opacity-80 hover:opacity-100 transition-opacity">
            <PartyFlag className="w-16 h-10 shadow ring-1 ring-white/10" />
            <div className="h-8 w-[1px] bg-slate-600"></div>
            <SunEmblem className="w-10 h-10 border-none" />
          </div>
          
          <p className="text-slate-400 font-serif text-sm tracking-[0.2em] mb-4 text-center">
             中國國民黨歷史演變時間軸
          </p>
          <div className="flex gap-4 text-[10px] text-slate-600 font-mono uppercase tracking-wider">
            <span>Powered by Gemini 2.5</span>
            <span>&bull;</span>
            <span>React App</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;