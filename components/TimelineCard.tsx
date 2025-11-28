import React from 'react';
import { HistoricalEra } from '../types';
import { SunEmblem } from './SunEmblem';

interface TimelineCardProps {
  era: HistoricalEra;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({ era, index, isExpanded, onToggle }) => {
  return (
    <div className={`relative flex flex-col md:flex-row gap-8 mb-24 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} group perspective-1000`}>
      
      {/* Sun Icon Marker */}
      <div className="absolute left-4 md:left-1/2 top-0 md:-translate-x-1/2 -ml-[23px] md:-ml-[25px] z-30 transition-transform duration-500 group-hover:scale-110">
        <div className={`absolute inset-0 bg-blue-500/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isExpanded ? 'opacity-60 animate-pulse' : ''}`}></div>
        <div className="relative bg-[#000095] rounded-full border-[4px] border-[#f0f2f5] shadow-lg">
          <SunEmblem className="w-10 h-10 md:w-11 md:h-11 border-none" />
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1 hidden md:block" />

      {/* Content Card */}
      <div 
        className={`flex-1 ml-12 md:ml-0 transition-all duration-700 ease-out transform
          ${isExpanded ? 'scale-100 z-30' : 'hover:-translate-y-2 z-20'}
        `}
      >
        <div 
          className={`
            bg-white rounded-lg overflow-hidden cursor-pointer transition-all duration-500 relative border border-slate-100
            ${isExpanded ? 'shadow-2xl ring-1 ring-blue-900/5' : 'shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,149,0.15)]'}
          `}
          onClick={onToggle}
        >
          {/* Decorative Color Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#000095] via-blue-500 to-red-600 relative z-10"></div>

          <div className="p-8 relative z-10">
            <div className="flex justify-between items-start mb-5">
              <span className="inline-block px-3 py-1 bg-slate-100 text-[#000095] text-xs font-bold tracking-widest rounded shadow-sm">
                {era.years}
              </span>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-3 group-hover:text-[#000095] transition-colors leading-tight">
              {era.title}
            </h3>
            <p className="text-slate-400 text-sm font-medium mb-6 tracking-[0.15em] uppercase border-b border-slate-100 pb-3">
              {era.eraName}
            </p>
            
            <p className="text-slate-600 leading-relaxed text-sm pl-4 border-l-[3px] border-red-500/50 italic">
              {era.description}
            </p>

            {/* Expandable Content */}
            <div className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-8' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
              <div className="overflow-hidden">
                <div className="bg-slate-50 p-6 rounded border border-slate-200 relative overflow-hidden">
                  <div className="absolute -right-10 -bottom-10 opacity-[0.05] pointer-events-none transform rotate-12">
                     <SunEmblem className="w-40 h-40 grayscale" />
                  </div>

                  <h4 className="text-[#000095] font-bold text-sm mb-4 flex items-center border-b border-slate-200 pb-2">
                    <span className="w-1.5 h-1.5 bg-red-600 mr-2 rotate-45"></span>
                    重要史實
                  </h4>
                  <ul className="space-y-3 relative z-10">
                    {era.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-[15px] text-slate-700 group/item">
                        <span className="text-slate-300 mr-3 mt-1.5 text-[10px] group-hover/item:text-blue-500 transition-colors">●</span>
                        <span className="leading-relaxed text-justify">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Toggle Button */}
            <div className="mt-8 flex justify-end pt-2">
               <span className="text-slate-400 text-xs font-bold uppercase tracking-widest group-hover:text-[#000095] transition-colors flex items-center gap-2">
                 {isExpanded ? "收起內容" : "展開詳情"}
                 <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${isExpanded ? 'rotate-180 text-red-600' : 'group-hover:translate-x-1'}`}>
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                   </svg>
                 </div>
               </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};