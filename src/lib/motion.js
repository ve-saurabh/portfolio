/* Read once at load, like the original main.js. */
const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;

export const reduceMotion = mq('(prefers-reduced-motion:reduce)');
export const finePointer = mq('(pointer:fine)');
/** Pointer effects (magnetic buttons, spotlight, cursor) run only with a mouse and full motion. */
export const pointerFx = finePointer && !reduceMotion;
