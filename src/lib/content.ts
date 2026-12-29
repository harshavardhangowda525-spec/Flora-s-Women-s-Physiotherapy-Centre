import type { StaticImageData } from "next/image";
import prenatal from "@/photos/prenatal.jpg";
import postnatal from "@/photos/postnatal.jpg";
import pelvic from "@/photos/pelvic.jpg";
import pain from "@/photos/pain.jpg";
import mobility from "@/photos/mobility.jpg";
import listen from "@/photos/journey-listen.jpg";
import assess from "@/photos/journey-assess.jpg";
import treat from "@/photos/journey-treat.jpg";
import carryOn from "@/photos/journey-continue.jpg";
import roomChair from "@/photos/room-chair.jpg";
import roomMirror from "@/photos/room-mirror.jpg";
import roomConsole from "@/photos/room-console.jpg";
import roomFlowers from "@/photos/room-flowers.jpg";
import roomShelves from "@/photos/room-shelves.jpg";
import hands from "@/photos/hands.jpg";

export type Service = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  /**
   * Set to true once the clinic confirms it offers this service. That removes
   * the "to be confirmed" note and adds the service to the structured data.
   */
  confirmed: boolean;
};

export const services: Service[] = [
  {
    id: "prenatal",
    title: "Prenatal rehabilitation",
    description:
      "Gentle movement and hands-on support for a body that is changing week by week.",
    image: prenatal,
    alt: "A pregnant woman in a green and gold sari, looking down at her bump",
    confirmed: false,
  },
  {
    id: "postnatal",
    title: "Postnatal rehabilitation",
    description:
      "Time that belongs to you after birth, to rebuild strength at a pace that suits life with a newborn.",
    image: postnatal,
    alt: "A mother with long dark hair looking down at the newborn in her arms",
    confirmed: false,
  },
  {
    id: "pelvic",
    title: "Pelvic health",
    description:
      "Unhurried, private conversations about the things many women are told to simply live with.",
    image: pelvic,
    alt: "A woman in a yellow sari sitting with her hands clasped in warm light",
    confirmed: false,
  },
  {
    id: "pain",
    title: "Pain management",
    description:
      "Looking at where it hurts, and at the days, desks and habits around it.",
    image: pain,
    alt: "A woman sitting on the floor, bent over her phone beside an open laptop",
    confirmed: false,
  },
  {
    id: "mobility",
    title: "Mobility rehabilitation",
    description:
      "Guided work on reach, balance and ease, so everyday movement feels like yours again.",
    image: mobility,
    alt: "A woman in a red sari standing beside a still lake, seen from behind",
    confirmed: false,
  },
];

export const journey = [
  {
    title: "We listen first",
    body: "Your first visit begins with a conversation. What you feel, what you have already tried, and what you would like to get back to.",
    image: listen,
    alt: "Hands writing in an open notebook",
  },
  {
    title: "We look at how you move",
    body: "An assessment of posture, strength and movement, explained in plain language as it happens. You can pause or stop at any point.",
    image: assess,
    alt: "A woman sitting cross-legged on a mat in a bright studio, her hand resting on her knee",
  },
  {
    title: "We build your plan",
    body: "Hands-on care and guided exercise, chosen for your body and your stage of life. Nothing off a shelf.",
    image: treat,
    alt: "Two hands pressing into an exercise mat",
  },
  {
    title: "You carry it with you",
    body: "Simple things to practise at home, and a plan that is reviewed and adjusted as you change.",
    image: carryOn,
    alt: "A woman drawing back the curtains to let in the morning light",
  },
];

export const gallery = [
  { image: roomChair, alt: "A woven lounge chair in a pale room with open shelves", size: "h-full" },
  { image: roomMirror, alt: "A pebble-shaped mirror above an oak console", size: "h-[78%] self-end" },
  { image: hands, alt: "A cup of tea being passed from one hand to another", size: "h-[62%] self-start" },
  { image: roomFlowers, alt: "White gladioli in a glass vase on a round table", size: "h-[88%] self-end" },
  { image: roomConsole, alt: "An oak console with a lamp, ceramics and dried protea", size: "h-[70%] self-center" },
  { image: roomShelves, alt: "Textured plaster artwork beneath floating shelves", size: "h-full" },
];
