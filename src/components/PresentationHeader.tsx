import React from 'react';
import { LayoutGrid, Maximize2, Minimize2 } from 'lucide-react';
import { SECTIONS } from '../data/presentationData';

interface PresentationHeaderProps {
  activeSection: number;
  totalSections: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenOverview: () => void;
}

export const PresentationHeader: React.FC<PresentationHeaderProps> = ({
  activeSection,
  totalSections,
  isFullscreen,
  onToggleFullscreen,
  onOpenOverview,
}) => {
  const currentMeta = SECTIONS.find((s) => s.id === activeSection) || SECTIONS[0];
  const formattedIndex = String(activeSection).padStart(2, '0');
  const formattedTotal = String(totalSections).padStart(2, '0');

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-paper/90 backdrop-blur-md border-b border-academic-border/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between text-xs tracking-wider uppercase font-medium select-none">
        
        {/* Left: Chapter name */}
        <div className="flex items-center space-x-3 text-charcoal/80">
          <span className="inline-block w-2 h-2 rounded-full bg-burgundy"></span>
          <span className="font-semibold text-charcoal tracking-widest">{currentMeta.chapter}</span>
          <span className="text-academic-gray hidden sm:inline">|</span>
          <span className="text-academic-gray hidden md:inline normal-case font-serif italic text-sm">
            {currentMeta.shortTitle}
          </span>
        </div>

        {/* Right: Actions & Slide count */}
        <div className="flex items-center space-x-4">
          {/* Section index overview button */}
          <button
            onClick={onOpenOverview}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-paper-dark/60 hover:bg-paper-dark text-charcoal transition-colors border border-academic-border/50"
            title="Danh mục bài trình bày (Phím O)"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-burgundy" />
            <span className="hidden sm:inline font-mono">DANH MỤC</span>
          </button>

          {/* Fullscreen toggle button */}
          <button
            onClick={onToggleFullscreen}
            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-paper-dark/60 hover:bg-paper-dark text-charcoal transition-colors border border-academic-border/50"
            title={isFullscreen ? "Thoát toàn màn hình (Phím F)" : "Toàn màn hình (Phím F)"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5 text-burgundy" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5 text-burgundy" />
            )}
            <span className="hidden md:inline font-mono">{isFullscreen ? "THOÁT F" : "TOÀN MÀN HÌNH"}</span>
          </button>

          {/* Slide counter display: 05 / 09 */}
          <div className="font-mono text-sm tracking-widest font-semibold px-2 py-0.5 rounded bg-burgundy/10 text-burgundy border border-burgundy/20">
            <span>{formattedIndex}</span>
            <span className="text-academic-gray mx-1">/</span>
            <span className="text-academic-gray">{formattedTotal}</span>
          </div>
        </div>

      </div>
    </header>
  );
};
