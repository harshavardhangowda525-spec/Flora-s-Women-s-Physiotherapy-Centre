"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 180, damping: 16, mass: 0.4 };

/** Lets its child lean towards the cursor. Touch input is left alone. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const follow = (event: PointerEvent<HTMLSpanElement>) => {
    if (still || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.22);
    y.set((event.clientY - box.top - box.height / 2) * 0.32);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.span
      className={`inline-flex ${className ?? ""}`}
      style={{ x: springX, y: springY }}
      onPointerMove={follow}
      onPointerLeave={release}
    >
      {children}
    </m.span>
  );
}
