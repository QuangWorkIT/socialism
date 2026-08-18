import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DOI_MOI_TIMELINE } from '../data/presentationData';
import { CheckCircle2 } from 'lucide-react';

export const Timeline: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeItem = DOI_MOI_TIMELINE[selectedIdx];

  return (
    <div className="w-full my-6">
      {/* Horizontal timeline bar */}
      <div className="relative mb-8 pt-4">
        {/* Background connecting line */}
        <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-academic-border -translate-y-1/2 z-0" />

        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {DOI_MOI_TIMELINE.map((item, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={item.year}
                onClick={() => setSelectedIdx(idx)}
                className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-paper-light border-burgundy shadow-academic ring-2 ring-burgundy/20 scale-105'
                    : 'bg-paper/80 border-academic-border/70 hover:border-ochre hover:bg-paper-light'
                }`}
              >
                {/* Year Badge */}
                <span className={`text-base md:text-xl font-mono font-bold ${
                  isSelected ? 'text-burgundy' : 'text-charcoal'
                }`}>
                  {item.year}
                </span>

                {/* Dot */}
                <div className={`w-3.5 h-3.5 rounded-full my-2 transition-all ${
                  isSelected ? 'bg-burgundy ring-4 ring-burgundy/20 scale-125' : 'bg-academic-gray/40'
                }`} />

                {/* Title */}
                <span className="text-xs font-bold font-sans tracking-tight text-charcoal uppercase">
                  {item.title}
                </span>
                
                <span className="text-[10px] text-academic-gray mt-0.5 hidden sm:inline">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Congress Detail Card */}
      <motion.div
        key={activeItem.year}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-paper-light border border-academic-border rounded-xl p-6 shadow-academic"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-academic-border/60 pb-4 mb-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-burgundy">
              <span>NĂM {activeItem.year}</span>
              <span>•</span>
              <span>{activeItem.subtitle}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-sans text-charcoal mt-1">
              {activeItem.title}
            </h3>
          </div>

          <div className="mt-2 md:mt-0 text-xs font-mono text-academic-gray bg-paper-dark px-3 py-1 rounded border border-academic-border/60 self-start">
            ĐỊNH HƯỚNG KINH TẾ
          </div>
        </div>

        <p className="text-base text-charcoal font-sans leading-relaxed mb-4">
          {activeItem.description}
        </p>

        <div className="p-3 bg-burgundy/5 border border-burgundy/20 rounded-lg flex items-start space-x-2.5 text-xs md:text-sm font-medium text-charcoal">
          <CheckCircle2 className="w-5 h-5 text-burgundy flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-burgundy font-mono uppercase block text-[11px] mb-0.5">
              KẾT QUẢ VÀ Ý NGHĨA QUAN TRỌNG:
            </span>
            <span>{activeItem.keyOutcome}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
