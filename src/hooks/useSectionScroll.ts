import { useEffect, useRef, useState } from 'react';

interface UseSectionScrollOptions {
  enabled?: boolean;
  sectionSelector?: string;
  lockDuration?: number; // duration in ms to lock wheel (default 300ms)
  isModalOpen?: boolean;
  onSectionChange?: (index: number) => void;
}

export function useSectionScroll({
  enabled = true,
  sectionSelector = 'section, footer',
  lockDuration = 300,
  isModalOpen = false,
  onSectionChange,
}: UseSectionScrollOptions = {}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isLockedRef = useRef(false);
  const lastWidthRef = useRef(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const currentIndexRef = useRef(0);
  currentIndexRef.current = currentIndex;

  useEffect(() => {
    if (!enabled) return;

    // On mobile (<768px), allow 100% native smooth touch scrolling without hijacking
    const isMobile = window.innerWidth < 768;

    // Detect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    const getSections = (): HTMLElement[] => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(sectionSelector));
      return els.filter((el) => {
        // filter out hidden elements or elements inside modals
        return el.offsetWidth > 0 && el.offsetHeight > 0 && !el.closest('[role="dialog"]');
      });
    };

    const syncCurrentIndex = () => {
      if (isLockedRef.current) return;
      const sections = getSections();
      if (!sections.length) return;
      const scrollY = window.scrollY;
      let closestIdx = 0;
      let minDiff = Infinity;
      sections.forEach((sec, idx) => {
        const diff = Math.abs(sec.offsetTop - scrollY);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });
      setCurrentIndex(closestIdx);
      currentIndexRef.current = closestIdx;
    };

    // Sync index on mount
    syncCurrentIndex();
    const initTimer = setTimeout(syncCurrentIndex, 60);

    const scrollToSection = (targetIndex: number) => {
      const sections = getSections();
      if (!sections.length) return;

      const clampedIndex = Math.max(0, Math.min(targetIndex, sections.length - 1));
      
      // If already at clamped index and tried to go out of bounds, return without locking
      if (clampedIndex === currentIndexRef.current && (targetIndex < 0 || targetIndex >= sections.length)) {
        return;
      }

      const targetEl = sections[clampedIndex];
      if (!targetEl) return;

      isLockedRef.current = true;
      setCurrentIndex(clampedIndex);
      if (onSectionChange) onSectionChange(clampedIndex);

      const top = targetEl.offsetTop;

      window.scrollTo({
        top,
        behavior: scrollBehavior,
      });

      setTimeout(() => {
        isLockedRef.current = false;
      }, lockDuration);
    };

    // Wheel event handler (Desktop only)
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;

      // Check if modal / popup is active
      if (isModalOpen || document.querySelector('[role="dialog"]') || document.body.style.overflow === 'hidden') {
        return;
      }

      // Check if scrolling inside an internal scrollable element
      let targetNode = e.target as HTMLElement | null;
      while (targetNode && targetNode !== document.body) {
        if (targetNode.scrollHeight > targetNode.clientHeight + 2) {
          const style = window.getComputedStyle(targetNode);
          if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
            const isAtTop = targetNode.scrollTop <= 0 && e.deltaY < 0;
            const isAtBottom = targetNode.scrollTop + targetNode.clientHeight >= targetNode.scrollHeight - 1 && e.deltaY > 0;
            if (!isAtTop && !isAtBottom) {
              return; // let internal container scroll
            }
          }
        }
        targetNode = targetNode.parentElement;
      }

      // Ignore micro touchpad movements
      if (Math.abs(e.deltaY) < 14) return;

      e.preventDefault();

      if (isLockedRef.current) return;

      if (e.deltaY > 0) {
        scrollToSection(currentIndexRef.current + 1);
      } else if (e.deltaY < 0) {
        scrollToSection(currentIndexRef.current - 1);
      }
    };

    // Keydown event handler
    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 768) return;
      if (isModalOpen || document.querySelector('[role="dialog"]')) return;
      const activeTag = (document.activeElement?.tagName || '').toUpperCase();
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;

      const keys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '];
      if (!keys.includes(e.key)) return;

      if (isLockedRef.current) {
        e.preventDefault();
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        scrollToSection(currentIndexRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        scrollToSection(currentIndexRef.current - 1);
      }
    };

    // Resize handler - only real width changes (avoid mobile toolbar jitter)
    const handleResize = () => {
      const currentW = window.innerWidth;
      if (Math.abs(currentW - lastWidthRef.current) > 60) {
        lastWidthRef.current = currentW;
        if (currentW >= 768) {
          const sections = getSections();
          if (sections[currentIndexRef.current]) {
            const top = sections[currentIndexRef.current].offsetTop;
            window.scrollTo({ top, behavior: 'auto' });
          }
        }
      }
    };

    // Only attach wheel listener if not mobile screen
    if (!isMobile) {
      window.addEventListener('wheel', handleWheel, { passive: false });
    }
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', syncCurrentIndex, { passive: true });

    return () => {
      clearTimeout(initTimer);
      if (!isMobile) {
        window.removeEventListener('wheel', handleWheel);
      }
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', syncCurrentIndex);
    };
  }, [enabled, sectionSelector, lockDuration, isModalOpen, onSectionChange]);

  return { currentIndex, setCurrentIndex };
}
