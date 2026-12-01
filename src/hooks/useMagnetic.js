import { useEffect, useRef } from 'react';
import { pointerFx } from '../lib/motion';

/** Magnetic button: it leans toward the pointer while hovered. Returns a ref. */
export default function useMagnetic() {
  const ref = useRef(null);
  useEffect(() => {
    const b = ref.current;
    if (!b || !pointerFx) return undefined;
    const move = (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    };
    const leave = () => { b.style.transform = ''; };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerleave', leave);
    return () => {
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerleave', leave);
    };
  }, []);
  return ref;
}
