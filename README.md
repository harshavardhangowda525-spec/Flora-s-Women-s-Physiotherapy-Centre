# Flora’s Women’s Physiotherapy Centre

Single-page website built with Next.js, TypeScript, Tailwind CSS, GSAP (ScrollTrigger, SplitText), Framer Motion and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before launch

| What | Where |
| --- | --- |
| Set the live address: `NEXT_PUBLIC_SITE_URL=https://…` (used for canonical, sitemap and social links) | hosting environment |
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

## Photography

All images are stock from [Pexels](https://www.pexels.com/license/). They do not show the clinic, its team or its patients. Pexels IDs, viewable at `https://www.pexels.com/photo/<id>/`:

- `hero.jpg`: 5793702
- `about.jpg`: 5793706
- `still-vase.jpg`: 5793643
- `prenatal.jpg`: 40269793
- `postnatal.jpg`: 9426607
- `pelvic.jpg`: 5793909
- `pain.jpg`: 5793696
- `mobility.jpg`: 5793710
- `journey-listen.jpg`: 5793791
- `journey-assess.jpg`: 5793651
- `journey-treat.jpg`: 5793895
- `journey-continue.jpg`: 5793803
- `welcome.jpg`: 5793921
- `portrait.jpg`: 8989818
- `room-chair.jpg`: 5793641
- `room-mirror.jpg`: 5793655
- `room-console.jpg`: 5793642
- `hands.jpg`: 5793704
- `room-flowers.jpg`: 5793646
- `table.jpg`: 5793782
- `room-shelves.jpg`: 5793652
- `protea.jpg`: 5793657
- `enquire.jpg`: 5793923
- `plaster.jpg`: detail of 5793652
