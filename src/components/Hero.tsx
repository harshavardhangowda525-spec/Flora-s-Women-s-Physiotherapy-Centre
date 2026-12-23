import Image from "next/image";
import hero from "@/photos/hero.jpg";
import { links, site } from "@/lib/site";
import { Magnetic } from "./Magnetic";

const lines = ["Empowering Women", "Through Every", "Stage of Life"];

/**
 * On wide screens the headline sits on the empty wall, resting along the
 * outstretched arms. On phones the photograph stands above the words.
 */
export function Hero() {
  return (
    <section id="top" data-hero className="relative bg-ivory lg:h-svh lg:min-h-[42rem]">
      <div data-hero-frame className="relative h-[60svh] min-h-96 overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <div className="hero-frame absolute inset-0 overflow-hidden">
          <div data-hero-image className="absolute inset-0 lg:-left-[9%]">
            <Image
              src={hero}
              alt="A physiotherapist guiding a woman’s outstretched arm in a calm, sunlit room"
              fill
              preload
              fetchPriority="high"
              quality={80}
              sizes="(max-width: 1023px) 130vw, 100vw"
              placeholder="blur"
              className="hero-image object-cover object-[30%_50%] lg:object-[50%_38%]"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-ivory via-ivory/0 via-30% lg:bg-linear-to-l lg:from-ivory/70 lg:via-ivory/25 lg:via-45% lg:to-transparent lg:to-65%" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-linear-to-t from-ivory/85 to-transparent lg:block" />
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
