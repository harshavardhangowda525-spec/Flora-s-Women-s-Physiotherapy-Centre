"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { setScroller } from "@/lib/scroll";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const OPEN = "inset(0% 0% 0% 0% round 1.25rem 1.25rem 1.25rem 1.25rem / 1.25rem 1.25rem 1.25rem 1.25rem)";
const MASKS: Record<string, string> = {
  pebble: "inset(14% 20% 14% 20% round 16rem 11rem 13rem 15rem / 13rem 15rem 14rem 17rem)",
  up: "inset(100% 0% 0% 0% round 1.25rem 1.25rem 1.25rem 1.25rem / 1.25rem 1.25rem 1.25rem 1.25rem)",
  side: "inset(0% 100% 0% 0% round 1.25rem 1.25rem 1.25rem 1.25rem / 1.25rem 1.25rem 1.25rem 1.25rem)",
};

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/**
 * All scroll-linked motion lives here, driven by data attributes, so the
 * sections themselves stay server-rendered and readable without scripts.
 */
export function ScrollChoreography() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.1, anchors: { offset: 0 } });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setScroller(lenis);

      // One chapter per task, so setup never holds up a tap on a slow phone.
      const scenes = gsap.context(() => {});
      const chapters = [hero, expand, () => journey(true), headings, statements, masks, drifts];
      let timer = 0;
      const next = () => {
        const chapter = chapters.shift();
        if (!chapter) return;
        scenes.add(chapter);
        timer = window.setTimeout(next, 16);
      };
      next();

      return () => {
        clearTimeout(timer);
        scenes.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        setScroller(null);
      };
    });

    media.add("(prefers-reduced-motion: reduce)", () => journey(false));
  });

  return null;
}

/** The opening photograph draws in at the edges as the next chapter arrives. */
function hero() {
  const scrollTrigger = { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true };
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger })
    .to("[data-hero-image]", { scale: 1.12, yPercent: 7 }, 0)
    .fromTo(
      "[data-hero-frame]",
      { clipPath: "inset(0% 0% 0% 0% round 0rem)" },
      { clipPath: "inset(0% 4% 9% 4% round 3rem)" },
      0,
    );
  gsap.matchMedia().add("(min-width: 1024px)", () => {
    gsap.to("[data-hero-copy]", { yPercent: -14, ease: "none", scrollTrigger });
  });
}

function headings() {
  for (const heading of all("[data-lines]")) {
    SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          yPercent: 130,
          duration: 1.25,
          ease: "power4.out",
          stagger: 0.12,
          scrollTrigger: { trigger: heading, start: "top 86%", once: true },
        }),
    });
  }

}

function statements() {
  for (const paragraph of all("[data-words]")) {
    SplitText.create(paragraph, {
      type: "words",
      autoSplit: true,
      aria: "none",
      onSplit: ({ words }) =>
        gsap.from(words, {
          opacity: 0.16,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: paragraph, start: "top 82%", end: "bottom 48%", scrub: 0.6 },
        }),
    });
  }

  for (const block of all("[data-rise]")) {
    gsap.from(block, {
      y: 36,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: block, start: "top 90%", once: true },
    });
  }

  gsap.from("[data-star]", {
    scale: 0,
    rotate: -40,
    transformOrigin: "50% 50%",
    duration: 0.9,
    ease: "back.out(1.8)",
    stagger: 0.09,
    scrollTrigger: { trigger: "[data-star]", start: "top 88%", once: true },
  });

  gsap.from("[data-wordmark]", {
    yPercent: 45,
    ease: "none",
    scrollTrigger: { trigger: "[data-wordmark]", start: "top bottom", end: "bottom bottom", scrub: true },
  });
}

function masks() {
  for (const frame of all("[data-mask]")) {
    const trigger = { trigger: frame, start: "top 80%", once: true };
    gsap.fromTo(
      frame,
      { clipPath: MASKS[frame.dataset.mask ?? "up"] },
      { clipPath: OPEN, duration: 1.7, ease: "expo.inOut", scrollTrigger: trigger, clearProps: "clipPath" },
    );
    const image = frame.querySelector("img");
    if (image) {
      gsap.from(image, { scale: 1.35, duration: 2.2, ease: "expo.out", scrollTrigger: trigger, clearProps: "transform" });
    }
  }

}

function drifts() {
  // The image is oversized by exactly the distance it travels.
  for (const layer of all("[data-parallax]")) {
    const travel = Number(layer.dataset.parallax);
    gsap.fromTo(
      layer,
      { yPercent: -travel, scale: 1 + travel / 50 },
      {
        yPercent: travel,
        scale: 1 + travel / 50,
        ease: "none",
        scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }

  for (const card of all("[data-drift]")) {
    gsap.fromTo(
      card,
      { y: Number(card.dataset.drift) * -0.6 },
      {
        y: Number(card.dataset.drift) * 0.6,
        ease: "none",
        scrollTrigger: { trigger: card.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 },
      },
    );
  }

  gsap.from("[data-strip-item]", {
    x: 260,
    ease: "power2.out",
    stagger: 0.06,
    scrollTrigger: { trigger: "[data-strip]", start: "top bottom", end: "center center", scrub: 1 },
  });
}

/** Each step's photograph wipes up over the last as its words reach the reader. */
function journey(animate: boolean) {
  const frames = all("[data-journey-frame]");
  const shown = "inset(0% 0% 0% 0%)";
  const hidden = "inset(100% 0% 0% 0%)";

  all("[data-journey-step]").forEach((step, index) => {
    if (index === 0) return;
    const frame = frames[index];
    if (!animate) {
      ScrollTrigger.create({
        trigger: step,
        start: "top 60%",
        onEnter: () => gsap.set(frame, { clipPath: shown }),
        onLeaveBack: () => gsap.set(frame, { clipPath: hidden }),
      });
      return;
    }
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: step, start: "top 95%", end: "top 35%", scrub: true },
      })
      .fromTo(frame, { clipPath: hidden }, { clipPath: shown }, 0)
      .fromTo(frame.querySelector("img"), { scale: 1.3, yPercent: 12 }, { scale: 1, yPercent: 0 }, 0)
      .fromTo(
        frames[index - 1].querySelector("img"),
        { scale: 1, yPercent: 0 },
        { scale: 1.22, yPercent: -10, immediateRender: false },
        0,
      );
  });

  if (animate) {
    gsap.from("[data-journey-line]", {
      scaleY: 0,
      ease: "none",
      scrollTrigger: { trigger: "[data-journey] ol", start: "top 60%", end: "bottom 60%", scrub: true },
    });
  }
}

/** A pebble of a photograph opens out to fill the screen. */
function expand() {
  gsap.fromTo(
    "[data-expand]",
    { clipPath: "inset(10% 24% 22% 24% round 20rem 14rem 17rem 19rem / 17rem 19rem 18rem 21rem)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 0rem 0rem 0rem 0rem / 0rem 0rem 0rem 0rem)",
      ease: "none",
      scrollTrigger: { trigger: "[data-expand]", start: "top 92%", end: "top 8%", scrub: true },
    },
  );
}
