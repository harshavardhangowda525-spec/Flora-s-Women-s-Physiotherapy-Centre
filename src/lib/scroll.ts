import type Lenis from "lenis";

/** Shared handle on the smooth scroller; null under reduced motion. */
let lenis: Lenis | null = null;

export const setScroller = (instance: Lenis | null) => {
  lenis = instance;
};

export const lockScroll = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
};
