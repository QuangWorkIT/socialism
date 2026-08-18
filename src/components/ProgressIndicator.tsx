import React from 'react';
import { SECTIONS } from '../data/presentationData';

interface ProgressIndicatorProps {
  activeSection: number;
  totalSections: number;
  onSelectSection: (index: number) => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  activeSection,
  totalSections,
  onSelectSection,
}) => {
  const progressPercent = ((activeSection - 1) / (totalSections - 1)) * 100;

  return (
    <>
      {/* Top thin linear progress line */}
      <div className="fixed top-14 left-0 right-0 h-0.5 bg-academic-border/40 z-40">
        <div
          className="h-full bg-burgundy transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Floating subtle side dot navigation */}
      <nav 
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center space-y-3 p-2 rounded-full bg-paper/60 backdrop-blur-sm border border-academic-border/50 shadow-academic"
        aria-label="Chỉ số tiến trình thuyết trình"
      >
        {Array.from({ length: totalSections }).map((_, idx) => {
          const sectionNum = idx + 1;
          const isActive = activeSection === sectionNum;
          const sectionData = SECTIONS[idx];

          return (
            <button
              key={sectionNum}
              onClick={() => onSelectSection(sectionNum)}
              className="group relative flex items-center justify-center p-1 focus:outline-none"
              title={`Phần ${sectionNum}: ${sectionData.shortTitle}`}
              aria-label={`Chuyển tới phần ${sectionNum}`}
            >
              {/* Dot visual */}
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-burgundy scale-125 ring-4 ring-burgundy/20'
                    : 'bg-academic-gray/40 group-hover:bg-charcoal group-hover:scale-110'
                }`}
              />

              {/* Tooltip on hover */}
              <span className="absolute right-8 px-2 py-1 bg-charcoal text-paper text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap font-medium font-sans">
                {String(sectionNum).padStart(2, '0')}. {sectionData.shortTitle}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
