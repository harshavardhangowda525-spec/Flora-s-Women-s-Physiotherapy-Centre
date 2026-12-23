"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gallery } from "@/lib/content";
import { lockScroll } from "@/lib/scroll";

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-6 ${back ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

const roundButton =
  "grid size-14 place-items-center rounded-full border border-ink/35 transition-colors duration-500 hover:bg-sage-deep hover:text-ivory";

export function Gallery() {
  const strip = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const slide = (direction: 1 | -1) => {
    const element = strip.current;
    element?.scrollBy({ left: direction * element.clientWidth * 0.6, behavior: "smooth" });
  };

  return (
    <section id="gallery" className="overflow-clip bg-ivory">
      <div className="chapter">
        <div className="gutter flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 data-lines className="display-lg">
              A quieter kind of room
            </h2>
            <p data-rise className="mt-5 max-w-[46ch]">
              Soft light, natural materials, space to breathe. These are representative photographs
              of the mood we have in mind; pictures of the centre itself will follow.
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" className={roundButton} onClick={() => slide(-1)} aria-label="Scroll gallery back">
              <Arrow back />
            </button>
            <button type="button" className={roundButton} onClick={() => slide(1)} aria-label="Scroll gallery forward">
              <Arrow />
            </button>
          </div>
        </div>

        <ul
          ref={strip}
          data-strip
          className="no-bar gutter mt-14 flex h-[26rem] gap-4 overflow-x-auto overscroll-x-contain md:mt-20 md:h-[38rem] md:gap-7"
        >
          {gallery.map((photo, index) => (
            <li key={photo.alt} data-strip-item className={`shrink-0 ${photo.size}`} style={{ aspectRatio: `${photo.image.width} / ${photo.image.height}` }}>
              <m.button
                type="button"
                layoutId={`photo-${index}`}
                onClick={() => setOpen(index)}
                aria-label={`Enlarge photograph: ${photo.alt}`}
                className="lift block h-full w-full"
                style={{ borderRadius: 20 }}
              >
                <span className="photo block h-full">
                  <Image
                    src={photo.image}
                    alt=""
                    placeholder="blur"
                    quality={70}
                    sizes="(max-width: 767px) 80vw, 45vw"
                    className="h-full w-full object-cover"
                  />
                </span>
              </m.button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox index={open} onChange={setOpen} />
    </section>
  );
}

function Lightbox({ index, onChange }: { index: number | null; onChange: (index: number | null) => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const isOpen = index !== null;

  const step = useCallback(
    (direction: 1 | -1) => {
      if (index !== null) onChange((index + direction + gallery.length) % gallery.length);
    },
    [index, onChange],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    dialog.current?.querySelector("button")?.focus();
    return () => {
      lockScroll(false);
      previous?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") onChange(null);
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "Tab") {
      const buttons = [...(dialog.current?.querySelectorAll("button") ?? [])];
      const edge = event.shiftKey ? buttons[0] : buttons.at(-1);
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? buttons.at(-1) : buttons[0])?.focus();
      }
    }
  };

  if (typeof document === "undefined") return null;
  const photo = index === null ? null : gallery[index];

  return createPortal(
    <AnimatePresence>
      {photo && (
        <m.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-80 flex flex-col items-center justify-center gap-6 bg-linen/75 p-5 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(event) => event.target === event.currentTarget && onChange(null)}
        >
          <m.div
            key={index}
            layoutId={`photo-${index}`}
            className="overflow-hidden shadow-2xl shadow-ink/25"
            style={{
              borderRadius: 20,
              aspectRatio: `${photo.image.width} / ${photo.image.height}`,
              width: `min(92vw, calc(74svh * ${photo.image.width / photo.image.height}))`,
            }}
          >
            <Image src={photo.image} alt={photo.alt} placeholder="blur" quality={80} sizes="92vw" className="h-full w-full object-cover" />
          </m.div>
          <div className="flex items-center gap-3">
            <button type="button" className="btn btn-dark" onClick={() => onChange(null)}>
              Close
            </button>
            <button type="button" className={roundButton} onClick={() => step(-1)} aria-label="Previous photograph">
              <Arrow back />
            </button>
            <button type="button" className={roundButton} onClick={() => step(1)} aria-label="Next photograph">
              <Arrow />
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
