import Image from "next/image";
import about from "@/photos/about.jpg";
import vase from "@/photos/still-vase.jpg";

export function About() {
  return (
    <section id="about" className="relative overflow-clip bg-linear-to-b from-ivory via-ivory to-linen">
      <div aria-hidden className="absolute -top-20 -right-40 size-[44rem] rounded-full bg-radial from-rose/35 to-transparent to-70%" />

      <div className="gutter chapter relative md:pb-24">
        <p data-words className="display-md max-w-[24ch] leading-[1.14]! font-light tracking-tight sm:max-w-[30ch] lg:text-[clamp(2.5rem,4.1vw,4.4rem)]">
          A woman’s body is asked to do extraordinary things. It deserves care that is just as
          thoughtful, and someone who takes the time to listen.
        </p>

        <div className="mt-20 grid gap-y-14 md:mt-32 md:grid-cols-12 md:gap-x-8">
          <div className="relative md:col-span-6 md:self-start">
            <div data-mask="pebble" className="photo aspect-[4/5]">
              <div data-parallax="7" className="h-full">
                <Image
                  src={about}
                  alt="A smiling physiotherapist standing behind a seated woman, supporting her shoulders"
                  placeholder="blur"
                  quality={70}
                  sizes="(max-width: 767px) 92vw, 46vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div
              data-drift="-28"
              className="glass absolute bottom-6 left-6 max-w-60 rounded-3xl px-6 py-5 text-[1.25rem] leading-snug font-medium"
            >
              Women-owned, and proudly LGBTQ+ friendly.
            </div>
          </div>

          <div className="flex flex-col justify-between gap-16 md:col-span-5 md:col-start-8 md:pt-24">
            <div>
              <h2 data-lines className="display-lg">
                Meet Flora’s
              </h2>
              <div data-rise className="mt-8 max-w-[44ch] space-y-5">
                <p>
                  Flora’s is a physiotherapy centre created around women’s health, in
                  Indiranagar’s HAL 2nd Stage.
                </p>
                <p>
                  The approach is a simple one. You are believed. Things are explained before they
                  happen. Your comfort sets the pace, and your questions are never too small.
                </p>
                <p>
                  Whether you are expecting, recovering, or tired of putting up with an ache, you
                  can come exactly as you are.
                </p>
              </div>
              <a data-rise href="#journey" className="link mt-8 inline-block font-semibold">
                See how a visit unfolds
              </a>
            </div>
            <div data-mask="side" className="photo aspect-[5/6] w-3/5 relative z-10 md:-ml-28 lg:-ml-52">
              <div data-parallax="10" className="h-full">
                <Image
                  src={vase}
                  alt="Dried flowers in a cream ceramic vase"
                  placeholder="blur"
                  quality={70}
                  sizes="(max-width: 767px) 55vw, 24vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
