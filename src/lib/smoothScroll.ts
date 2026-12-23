import { useEffect, type RefObject } from 'react';

/**
 * Attaches smooth damped wheel scrolling to a scrollable dropdown container
 * while allowing page scroll chaining at boundaries and respecting reduced motion.
 */
export function useSmoothWheelScroll(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean
): void {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let targetTop = el.scrollTop;
    let rafId = 0;

    const animate = () => {
      const diff = targetTop - el.scrollTop;
      if (Math.abs(diff) < 0.6) {
        el.scrollTop = targetTop;
        rafId = 0;
        return;
      }
      el.scrollTop += diff * 0.24;
      rafId = requestAnimationFrame(animate);
    };

    const onWheel = (e: WheelEvent) => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0 || e.deltaY === 0) return;

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
          ? e.deltaY * el.clientHeight
          : e.deltaY;

      const goingUp = delta < 0;
      const goingDown = delta > 0;
      if ((goingUp && el.scrollTop <= 0) || (goingDown && el.scrollTop >= maxScroll)) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      if (rafId === 0) {
        targetTop = el.scrollTop;
      }
      targetTop = Math.max(0, Math.min(maxScroll, targetTop + delta));
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onScroll = () => {
      if (rafId === 0) {
        targetTop = el.scrollTop;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ref, enabled]);
}
