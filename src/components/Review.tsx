import Image from "next/image";
import plaster from "@/photos/plaster.jpg";
import protea from "@/photos/protea.jpg";
import { links, site } from "@/lib/site";

function Stars() {
  return (
    <span className="flex gap-1.5 text-rose-deep" role="img" aria-label="Five out of five stars">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} data-star viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
          <path d="m12 2.6 2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.4-6 3.4 1.3-6.7-5-4.6 6.8-.8z" />
        </svg>
      ))}
    </span>
  );
}

export function Review() {
  const { rating, reviewText, reviewAuthor } = site.google;
  return (
    <section aria-labelledby="review-heading" className="relative overflow-clip bg-linen">
      <Image src={plaster} alt="" fill quality={70} sizes="100vw" className="object-cover opacity-45 mix-blend-multiply" />
      <div className="absolute inset-0 bg-linear-to-b from-ivory via-transparent to-champagne/60" />

      <div className="gutter chapter relative grid gap-12 md:grid-cols-12 md:items-center md:gap-8">
        <div className="relative md:col-span-5">
          <div data-mask="up" className="photo aspect-[4/5] max-md:w-4/5">
            <div data-parallax="8" className="h-full">
              <Image
                src={protea}
                alt="A dried protea in a smoked glass vase"
                placeholder="blur"
                quality={70}
                sizes="(max-width: 767px) 75vw, 38vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div data-drift="-90" className="glass absolute -bottom-8 right-0 rounded-[2rem] px-8 pt-5 pb-7 md:-right-20 md:bottom-14 md:px-11">
            <p className="text-[clamp(6rem,12vw,11rem)] leading-[0.95] font-extralight tracking-tighter lining-nums">
              {rating}
            </p>
            <Stars />
          </div>
        </div>

        <div className="max-md:pt-8 md:col-span-5 md:col-start-8">
          <h2 id="review-heading" data-lines className="display-lg">
            Rated {rating} on Google
          </h2>
          {reviewText ? (
            <figure data-rise className="mt-8">
              <blockquote className="text-[1.6rem] leading-snug font-light">“{reviewText}”</blockquote>
              <figcaption className="mt-4 font-semibold">
                {reviewAuthor ? `${reviewAuthor}, on Google` : "Google review"}
              </figcaption>
            </figure>
          ) : (
            <p data-rise className="mt-7 max-w-[36ch] text-[1.3rem]">
              That is from one review so far, and we are grateful for it. You can read it in full on
              Google, in the reviewer’s own words.
            </p>
          )}
          <a data-rise href={links.listing} target="_blank" rel="noopener" className="btn btn-line mt-9">
            Read the review on Google
          </a>
        </div>
      </div>
    </section>
  );
}
