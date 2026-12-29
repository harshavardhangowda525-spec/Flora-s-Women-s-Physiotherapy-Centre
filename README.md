# Flora’s Women’s Physiotherapy Centre

Single-page website built with Next.js, TypeScript, Tailwind CSS, GSAP (ScrollTrigger, SplitText), Framer Motion and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run preview  # serves out/ the way Cloudflare does
```

## Before launch

| What | Where |
| --- | --- |
| When the clinic’s own domain is connected, set it as `siteUrl` (used for canonical, sitemap and social links) | `src/lib/site.ts` |
| Confirm each service, then set `confirmed: true`. This removes the “to be confirmed” note and adds it to structured data | `src/lib/content.ts` |
| Paste the exact Google review text and author | `reviewText`, `reviewAuthor` in `src/lib/site.ts` |
| Replace stock photographs with real ones (same file names), then update the alt text and the notes in `Gallery.tsx` and `Footer.tsx` | `src/photos/` |
| Have the clinic approve the wording about its approach and the four visit steps | `About.tsx`, `src/lib/content.ts` |

## How it fits together

- `src/lib/site.ts` holds the phone number, address and links; everything else reads from it.
- `src/components/ScrollChoreography.tsx` owns all scroll motion. Sections opt in with `data-*` attributes and stay server-rendered, so the page is complete without JavaScript.
- Framer Motion handles interface state: navigation, magnetic buttons, gallery viewer, form feedback.
- The enquiry form opens WhatsApp with a prepared message. Nothing is sent to or stored on a server.
- `prefers-reduced-motion` turns off smooth scrolling and all scroll animation.

## Hosting

The site is a static export served by Cloudflare Workers (`wrangler.jsonc`). To publish, sign in once with `npx wrangler login`, then:

```bash
npm run deploy
```

`next build` has no image server to rely on here, so `scripts/photos.mjs` runs after it and writes each photograph as WebP in every size the pages request. Response headers live in `public/_headers`, which also keeps the `workers.dev` address out of search engines until the clinic’s own domain is in use.

## Photography

All images are stock from [Pexels](https://www.pexels.com/license/). They do not show the clinic, its team or its patients. Pexels IDs, viewable at `https://www.pexels.com/photo/<id>/`:

- `hero.jpg`: 7351724
- `about.jpg`: 9426612
- `still-vase.jpg`: 5793643
- `prenatal.jpg`: 14742279
- `postnatal.jpg`: 9426607
- `pelvic.jpg`: 20158866
- `pain.jpg`: 7351638 (cropped)
- `mobility.jpg`: 5858761
- `journey-listen.jpg`: 6392966
- `journey-assess.jpg`: 8436706
- `journey-treat.jpg`: 8436705
- `journey-continue.jpg`: 29172782
- `welcome.jpg`: 7920200
- `portrait.jpg`: 8989818
- `room-chair.jpg`: 5793641
- `room-mirror.jpg`: 5793655
- `room-console.jpg`: 5793642
- `hands.jpg`: 7351726
- `room-flowers.jpg`: 5793646
- `room-shelves.jpg`: 5793652
- `protea.jpg`: 5793657
- `enquire.jpg`: 7351640
- `plaster.jpg`: detail of 5793652
