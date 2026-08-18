import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SectionNavigationProps {
  activeSection: number;
  totalSections: number;
  onPrev: () => void;
  onNext: () => void;
}

export const SectionNavigation: React.FC<SectionNavigationProps> = ({
  activeSection,
  totalSections,
  onPrev,
  onNext,
}) => {
  const isFirst = activeSection === 1;
  const isLast = activeSection === totalSections;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-3 bg-paper-light/90 backdrop-blur-md px-4 py-2 rounded-full border border-academic-border shadow-academic transition-all">
      {/* Previous Button */}
      <button
        onClick={onPrev}
        disabled={isFirst}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
          isFirst
            ? 'text-academic-gray/40 cursor-not-allowed'
            : 'text-charcoal hover:text-burgundy hover:bg-paper-dark/60 active:scale-95'
        }`}
        title="Trang trước (Mũi tên Trái)"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Trước</span>
      </button>

      <span className="h-4 w-[1px] bg-academic-border" />

      {/* Keyboard Shortcut Hints */}
      <div className="hidden sm:flex items-center space-x-1 text-[10px] text-academic-gray font-mono px-2">
        <kbd className="px-1.5 py-0.5 bg-paper border border-academic-border rounded text-charcoal">←</kbd>
        <kbd className="px-1.5 py-0.5 bg-paper border border-academic-border rounded text-charcoal">→</kbd>
        <span>dùng phím</span>
      </div>

      <span className="hidden sm:inline-block h-4 w-[1px] bg-academic-border" />

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={isLast}
        className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
          isLast
            ? 'text-academic-gray/40 cursor-not-allowed'
            : 'bg-burgundy text-white hover:bg-burgundy-dark active:scale-95 shadow-sm'
        }`}
        title="Trang sau (Mũi tên Phải / Phím Cách)"
      >
        <span>{isLast ? "Hoàn tất" : "Tiếp theo"}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
