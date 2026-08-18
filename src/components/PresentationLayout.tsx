import React from 'react';
import { usePresentationNavigation } from '../hooks/usePresentationNavigation';
import { PresentationHeader } from './PresentationHeader';
import { ProgressIndicator } from './ProgressIndicator';
import { SectionNavigation } from './SectionNavigation';
import { OverviewModal } from './OverviewModal';
import { SECTIONS } from '../data/presentationData';

import { Section01Opening } from '../sections/Section01Opening';
import { Section02Problem } from '../sections/Section02Problem';
import { Section03Transition } from '../sections/Section03Transition';
import { Section04VietnamContext } from '../sections/Section04VietnamContext';
import { Section05SkipCapitalism } from '../sections/Section05SkipCapitalism';
import { Section06LeninBridge } from '../sections/Section06LeninBridge';
import { Section07ProductionRelations } from '../sections/Section07ProductionRelations';
import { Section08DoiMoi } from '../sections/Section08DoiMoi';
import { Section09Conclusion } from '../sections/Section09Conclusion';
import { Section10References } from '../sections/Section10References';

export const PresentationLayout: React.FC = () => {
  const totalSections = SECTIONS.length;
  const {
    activeSection,
    goToSection,
    nextSection,
    prevSection,
    isFullscreen,
    toggleFullscreen,
    showOverview,
    setShowOverview,
  } = usePresentationNavigation({ totalSections });

  return (
    <div className="relative min-h-screen bg-paper text-charcoal selection:bg-burgundy selection:text-white font-sans">
      {/* Top Header */}
      <PresentationHeader
        activeSection={activeSection}
        totalSections={totalSections}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onOpenOverview={() => setShowOverview(true)}
      />

      {/* Top Progress Line & Side Indicator */}
      <ProgressIndicator
        activeSection={activeSection}
        totalSections={totalSections}
        onSelectSection={goToSection}
      />

      {/* Main Snap Scrolling Sections Container */}
      <main className="presentation-container">
        <Section01Opening />
        <Section02Problem />
        <Section03Transition />
        <Section04VietnamContext />
        <Section06LeninBridge />
        <Section05SkipCapitalism />
        <Section07ProductionRelations />
        <Section08DoiMoi />
        <Section09Conclusion />
        <Section10References />
      </main>

      {/* Floating Bottom Navigation */}
      <SectionNavigation
        activeSection={activeSection}
        totalSections={totalSections}
        onPrev={prevSection}
        onNext={nextSection}
      />

      {/* Section Sitemap Overview Modal */}
      <OverviewModal
        isOpen={showOverview}
        activeSection={activeSection}
        onClose={() => setShowOverview(false)}
        onSelectSection={goToSection}
      />
    </div>
  );
};
