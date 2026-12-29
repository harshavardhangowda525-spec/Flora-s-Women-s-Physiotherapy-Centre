import Image from "next/image";
import hero from "@/photos/hero.jpg";
import { links, site } from "@/lib/site";
import { Magnetic } from "./Magnetic";

const lines = ["Empowering Women", "Through Every", "Stage of Life"];

/**
 * On wide screens the woman sits to the left and the wall behind her fades into
 * the page, which leaves the right side to the headline. On phones the photograph stands above the words.
 */
export function Hero() {
  return (
    <section id="top" data-hero className="relative bg-ivory lg:h-svh lg:min-h-[42rem]">
      <div data-hero-frame className="relative h-[60svh] min-h-96 overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <div className="hero-frame absolute inset-0 overflow-hidden">
          <div data-hero-image className="hero-photo absolute inset-0 lg:right-[26%] lg:-left-[36%] xl:right-[19%] xl:-left-[29%]">
            <Image
              src={hero}
              alt="A woman sitting cross-legged on a yoga mat at home, hands resting on her knees"
              fill
              preload
              fetchPriority="high"
              quality={80}
              sizes="(max-width: 1023px) 140vw, 110vw"
              placeholder="blur"
              className="hero-image object-cover object-[49%_35%] lg:object-[49%_0%]"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-ivory via-ivory/0 via-30% lg:hidden" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/6 bg-linear-to-t from-ivory/85 to-transparent lg:block" />
        </div>
      </div>

      <div
        data-hero-copy
        className="gutter relative -mt-16 pb-16 lg:mt-0 lg:flex lg:h-full lg:flex-col lg:justify-between lg:pt-[max(8rem,17svh)] lg:pb-12"
      >
        <h1 className="display-hero lg:ml-[53%] lg:text-[min(5vw,6.25rem)]">
          {lines.map((line, index) => (
            <span key={line} className="hero-line whitespace-nowrap" style={{ "--i": index } as React.CSSProperties}>
              <span>{line} </span>
            </span>
          ))}
        </h1>

        <div className="hero-fade mt-7 lg:mt-0 lg:ml-[53%] xl:flex xl:items-end xl:justify-between xl:gap-8">
          <p className="max-w-[26rem] text-xl leading-snug font-medium">
            Physiotherapy for women, by a women-owned clinic in Indiranagar, Bengaluru.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-5 xl:mt-0 xl:shrink-0">
            <Magnetic>
              <a href="#enquire" className="btn btn-dark">
                Book an appointment
              </a>
            </Magnetic>
            <a href={links.call} className="link font-medium whitespace-nowrap 2xl:inline lg:hidden">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
