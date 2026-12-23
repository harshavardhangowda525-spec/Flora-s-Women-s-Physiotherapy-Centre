import Image from "next/image";
import portrait from "@/photos/portrait.jpg";
import welcome from "@/photos/welcome.jpg";

export function Welcome() {
  return (
    <section className="relative overflow-clip bg-linear-to-b from-sage-deep from-30% to-ivory to-30%">
      <div data-expand className="on-dark relative h-[78svh] overflow-hidden lg:h-[104svh]">
        <div data-parallax="6" className="h-full">
          <Image
            src={welcome}
            alt="Three women laughing together on a sofa"
            placeholder="blur"
            quality={80}
            sizes="(max-width: 767px) 180vw, 100vw"
            className="h-full w-full object-cover object-[45%_30%]"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-sage-deep/90 via-sage-deep/20 via-45% to-transparent to-60%" />
        <h2 data-lines className="display-xl gutter absolute inset-x-0 bottom-10 text-ivory lg:bottom-20 lg:max-w-[72%]">
          Every woman is welcome here
        </h2>
      </div>

      <div className="gutter grid items-end gap-10 pt-14 md:grid-cols-12 md:pt-0">
        <p data-rise className="max-w-[40ch] text-[1.35rem] leading-normal md:col-span-6 md:pt-24">
          New mothers and grandmothers. Desk workers and dancers. Lesbian, bisexual, trans and queer
          women. This is a women-owned centre and an LGBTQ+ friendly space, and you never have to
          explain why you belong in it.
        </p>
        <div data-mask="pebble" className="photo relative ml-auto aspect-[4/5] w-3/5 md:col-span-4 md:col-start-9 md:-mt-32 md:w-full">
          <div data-parallax="8" className="h-full">
            <Image
              src={portrait}
              alt="A woman in a sari looking towards warm sunlight"
              placeholder="blur"
              quality={70}
              sizes="(max-width: 767px) 60vw, 30vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
