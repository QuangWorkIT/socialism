import React from 'react';
import { X, Clock, BookOpen } from 'lucide-react';
import { SECTIONS } from '../data/presentationData';

interface OverviewModalProps {
  isOpen: boolean;
  activeSection: number;
  onClose: () => void;
  onSelectSection: (index: number) => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  isOpen,
  activeSection,
  onClose,
  onSelectSection,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-md transition-opacity">
      <div className="bg-paper border border-academic-border w-full max-w-4xl rounded-xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-academic-gray hover:text-charcoal bg-paper-dark/60 rounded-full transition-colors"
          title="Đóng (Phím Esc)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 border-b border-academic-border pb-4">
          <div className="flex items-center space-x-2 text-xs font-mono font-semibold uppercase text-burgundy tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>CẤU TRÚC BÀI THUYẾT TRÌNH (9 PHẦN)</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold font-sans text-charcoal mt-1">
            Mục lục bài thuyết trình 20 phút
          </h3>
          <p className="text-xs text-academic-gray mt-1">
            Bấm chọn bất kỳ phần nào để di chuyển ngay tới trang thuyết trình đó.
          </p>
        </div>

        {/* Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SECTIONS.map((sec) => {
            const isActive = sec.id === activeSection;
            return (
              <button
                key={sec.id}
                onClick={() => {
                  onSelectSection(sec.id);
                  onClose();
                }}
                className={`text-left p-4 rounded-lg border transition-all flex flex-col justify-between h-full ${
                  isActive
                    ? 'bg-burgundy/10 border-burgundy shadow-sm ring-1 ring-burgundy/30'
                    : 'bg-paper-light border-academic-border/70 hover:border-ochre hover:bg-paper-dark/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className={`font-bold ${isActive ? 'text-burgundy' : 'text-academic-gray'}`}>
                      PHẦN {String(sec.id).padStart(2, '0')}
                    </span>
                    <span className="flex items-center space-x-1 text-academic-gray text-[10px]">
                      <Clock className="w-3 h-3" />
                      <span>{sec.durationMinutes} ph</span>
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-charcoal font-sans leading-snug">
                    {sec.fullTitle}
                  </h4>
                </div>

                <div className="mt-4 pt-2 border-t border-academic-border/40 text-[11px] font-mono text-academic-gray flex justify-between items-center">
                  <span>{sec.shortTitle}</span>
                  {isActive && (
                    <span className="text-burgundy font-bold uppercase text-[10px]">Đang phát</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-academic-border/60 text-center text-xs text-academic-gray">
          Mẹo: Sử dụng các phím mũi tên <kbd className="px-1 bg-paper-dark border rounded text-charcoal">←</kbd> <kbd className="px-1 bg-paper-dark border rounded text-charcoal">→</kbd> hoặc phím <kbd className="px-1 bg-paper-dark border rounded text-charcoal">Space</kbd> để chuyển slide nhanh.
        </div>

      </div>
    </div>
  );
};
