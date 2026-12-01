import { useEffect, useRef } from 'react';

/**
 * Calls `onFrame` at most once per animation frame while the page scrolls or
 * resizes, and once on mount.
 */
export default function useScrollFrame(onFrame) {
  const cb = useRef(onFrame);
  cb.current = onFrame;

  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; cb.current(); };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    run();
    return () => {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, []);
}
