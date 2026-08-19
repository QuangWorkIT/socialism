import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DOI_MOI_TIMELINE } from '../data/presentationData';
import { CheckCircle2 } from 'lucide-react';

export const Timeline: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeItem = DOI_MOI_TIMELINE[selectedIdx];

  return (
    <div className="w-full my-6">
      {/* Congress Cards Selection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {DOI_MOI_TIMELINE.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={item.year}
              onClick={() => setSelectedIdx(idx)}
              className={`flex flex-col items-center text-center p-3 rounded-2xl border transition-all group ${
                isSelected
                  ? 'bg-paper-light border-burgundy shadow-academic ring-2 ring-burgundy/20 scale-102'
                  : 'bg-paper/80 border-academic-border/70 hover:border-ochre hover:bg-paper-light'
              }`}
            >
              {/* Image Preview Thumbnail */}
              {item.image && (
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-2.5 border border-academic-border/60 bg-paper-dark relative shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute bottom-1.5 left-2 font-mono text-[10px] font-bold text-paper-light uppercase tracking-wider">
                    NĂM {item.year}
                  </span>
                </div>
              )}

              {/* Title */}
              <span className={`text-xs md:text-sm font-extrabold font-sans tracking-tight uppercase ${
                isSelected ? 'text-burgundy' : 'text-charcoal'
              }`}>
                {item.title}
              </span>
              
              <span className="text-[10px] text-academic-gray mt-0.5 font-sans leading-tight">
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Congress Detail Card */}
      <motion.div
        key={activeItem.year}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-paper-light border-2 border-academic-border rounded-2xl p-6 shadow-academic"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Congress Image Card */}
          {activeItem.image && (
            <div className="md:col-span-4 flex justify-center">
              <div className="relative group w-full max-w-xs bg-paper border border-academic-border/80 p-2.5 rounded-xl shadow-sm">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] w-full bg-paper-dark border border-academic-border/60">
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent p-2.5 flex items-end">
                    <span className="font-mono text-xs font-bold text-ochre-light uppercase tracking-wider">
                      {activeItem.title} ({activeItem.year})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Details Content */}
          <div className={activeItem.image ? "md:col-span-8" : "md:col-span-12"}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-academic-border/60 pb-3 mb-3">
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono font-bold text-burgundy">
                  <span>NĂM {activeItem.year}</span>
                  <span>•</span>
                  <span>{activeItem.subtitle}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-sans text-charcoal mt-1 uppercase">
                  {activeItem.title}
                </h3>
              </div>

              <div className="mt-2 sm:mt-0 text-xs font-mono text-ochre-dark bg-ochre/10 px-3 py-1 rounded border border-ochre/20 self-start">
                ĐỊNH HƯỚNG KINH TẾ
              </div>
            </div>

            <p className="text-sm md:text-base text-charcoal font-sans leading-relaxed mb-4">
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
          </div>

        </div>
      </motion.div>
    </div>
  );
};

