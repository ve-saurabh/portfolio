import { useEffect, useRef } from 'react';
import { pointerFx } from '../lib/motion';

const SPOTLIGHT = '.bento .card,.cols .card,.step';
const INTERACTIVE = 'a,button,[role="button"],input,select,textarea,label';

/**
 * Mouse-only effects (off for touch and reduced motion):
 *  - Cursor follower: a dot and a ring trail the pointer; the ring lags more
 *    and grows over links and buttons.
 *  - Spotlight: cards and process steps get a soft light under the pointer.
 *  - Project previews: clicking the scrolling screenshot opens the project.
 */
export default function PointerEffects() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!pointerFx) return undefined;
    const root = document.documentElement;
    const dot = dotRef.current, ring = ringRef.current;
    let mx = -100, my = -100, dx = mx, dy = my, rx = mx, ry = my, raf = 0;

    function tick() {
      dx += (mx - dx) * 0.35; dy += (my - dy) * 0.35;
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      dot.style.transform = `translate(${dx}px,${dy}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
    }
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      if (mx < -50) { dx = rx = e.clientX; dy = ry = e.clientY; }
      mx = e.clientX; my = e.clientY;
      root.classList.add('cur-on');
      root.classList.toggle('cur-hover', !!e.target.closest?.(INTERACTIVE));
      if (!raf) raf = requestAnimationFrame(tick);

      const card = e.target.closest?.(SPOTLIGHT);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };
    const onLeave = () => root.classList.remove('cur-on');
    const onDown = () => root.classList.add('cur-down');
    const onUp = () => root.classList.remove('cur-down');
    const onClick = (e) => {
      const shot = e.target.closest?.('.shot');
      shot?.parentNode.querySelector('a.link')?.click();
    };

    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    addEventListener('pointerdown', onDown);
    addEventListener('pointerup', onUp);
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      removeEventListener('pointerdown', onDown);
      removeEventListener('pointerup', onUp);
      document.removeEventListener('click', onClick);
      root.classList.remove('cur-on', 'cur-hover', 'cur-down');
    };
  }, []);

  if (!pointerFx) return null;
  return (
    <>
      <div className="cur-ring" ref={ringRef} aria-hidden="true" />
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
