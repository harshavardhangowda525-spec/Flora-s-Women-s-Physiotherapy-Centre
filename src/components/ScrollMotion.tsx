"use client";

import dynamic from "next/dynamic";

/** The opening is pure CSS, so the scroll engine can load after hydration. */
export const ScrollMotion = dynamic(
  () => import("./ScrollChoreography").then((module) => module.ScrollChoreography),
  { ssr: false },
);
