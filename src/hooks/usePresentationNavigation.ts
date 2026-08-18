import { useState, useEffect, useCallback } from 'react';

interface UsePresentationNavigationProps {
  totalSections: number;
}

export function usePresentationNavigation({ totalSections }: UsePresentationNavigationProps) {
  const [activeSection, setActiveSection] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);

  const goToSection = useCallback((sectionIndex: number) => {
    const clamped = Math.max(1, Math.min(totalSections, sectionIndex));
    setActiveSection(clamped);
    const element = document.getElementById(`section-${clamped}`);
    if (element) {
      const titleElement = element.querySelector('[data-section-title]') || element.querySelector('h1, h2') || element;
      titleElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [totalSections]);

  const nextSection = useCallback(() => {
    if (activeSection < totalSections) {
      goToSection(activeSection + 1);
    }
  }, [activeSection, totalSections, goToSection]);

  const prevSection = useCallback(() => {
    if (activeSection > 1) {
      goToSection(activeSection - 1);
    }
  }, [activeSection, goToSection]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.warn("Fullscreen request error:", err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
        });
      }
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid hotkey triggering inside input fields
      if (['input', 'textarea', 'select'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'Space':
        case 'PageDown':
          e.preventDefault();
          nextSection();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          prevSection();
          break;
        case 'Home':
          e.preventDefault();
          goToSection(1);
          break;
        case 'End':
          e.preventDefault();
          goToSection(totalSections);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'o':
        case 'O':
        case 'Escape':
          if (e.key === 'Escape' && showOverview) {
            setShowOverview(false);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSection, prevSection, goToSection, totalSections, toggleFullscreen, showOverview]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Scroll sync with Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5,
    };

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionIdStr = entry.target.id.replace('section-', '');
          const sectionNum = parseInt(sectionIdStr, 10);
          if (!isNaN(sectionNum)) {
            setActiveSection(sectionNum);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    for (let i = 1; i <= totalSections; i++) {
      const el = document.getElementById(`section-${i}`);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [totalSections]);

  return {
    activeSection,
    goToSection,
    nextSection,
    prevSection,
    isFullscreen,
    toggleFullscreen,
    showOverview,
    setShowOverview,
  };
}
