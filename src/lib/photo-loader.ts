import type { ImageLoaderProps } from "next/image";

/** Points each requested width at the WebP file that scripts/photos.mjs writes. */
export default function photoLoader({ src, width }: ImageLoaderProps) {
  return process.env.NODE_ENV === "production"
    ? src.replace(/\.jpg$/, `-${width}.webp`)
    : `${src}?w=${width}`;
}
