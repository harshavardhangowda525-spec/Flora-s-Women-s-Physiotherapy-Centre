import Image from "next/image";
import { journey } from "@/lib/content";

/**
 * The photograph stays put while the words travel. ScrollChoreography wipes
 * each frame over the last; without scripts the first frame simply remains.
 */
export function Journey() {
  return (
    <section id="journey" data-journey className="on-dark relative bg-sage-deep text-ivory">
      <div className="lg:grid lg:grid-cols-12">
        <div className="sticky top-0 z-10 h-[52svh] bg-sage-deep p-3 pt-20 lg:order-2 lg:col-span-7 lg:h-svh lg:p-5">
          <div className="relative h-full overflow-hidden rounded-3xl lg:rounded-[2rem]">
            {journey.map((step, index) => (
              <div
                key={step.title}
                data-journey-frame
                className="absolute inset-0 overflow-hidden"
                style={index ? { clipPath: "inset(100% 0% 0% 0%)" } : undefined}
              >
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  placeholder="blur"
                  quality={70}
                  sizes="(max-width: 1023px) 96vw, 58vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="gutter relative lg:order-1 lg:col-span-5 lg:pr-10">
          <div aria-hidden className="absolute inset-y-[50svh] left-0 hidden w-px bg-ivory/15 lg:left-[clamp(1.25rem,4.5vw,5rem)] lg:block">
            <div data-journey-line className="h-full w-px origin-top bg-champagne" />
          </div>
          <div className="lg:pl-14">
            <h2 data-lines className="display-lg pt-14 lg:pt-40">
              Your visit, step by step
            </h2>
            <ol>
              {journey.map((step, index) => (
                <li
                  key={step.title}
                  data-journey-step
                  className="flex min-h-[48svh] flex-col justify-center py-10 lg:min-h-[88svh]"
                >
                  <span aria-hidden className="display-lg text-champagne">
                    {index + 1}
                  </span>
                  <h3 className="display-md mt-4">{step.title}</h3>
                  <p className="mt-4 max-w-[36ch] text-[1.25rem] text-ivory/90">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
