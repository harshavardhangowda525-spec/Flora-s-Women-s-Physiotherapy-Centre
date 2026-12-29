import Image from "next/image";
import { services, type Service } from "@/lib/content";

const [prenatal, postnatal, pelvic, pain, mobility] = services;

function Copy({ service, className }: { service: Service; className?: string }) {
  return (
    <div data-rise className={className}>
      <h3 className="display-md">{service.title}</h3>
      <p className="mt-3 max-w-[42ch]">{service.description}</p>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <a href="#enquire" data-service={service.id} className="link font-semibold">
          Ask about {service.title.toLowerCase()}
        </a>
        {!service.confirmed && (
          <span className="text-base text-sage-mid">Availability to be confirmed by the clinic</span>
        )}
      </p>
    </div>
  );
}

function Card({
  service,
  ratio,
  mask,
  className,
}: {
  service: Service;
  ratio: string;
  mask: "up" | "side" | "pebble";
  className?: string;
}) {
  return (
    <article className={`lift ${className ?? ""}`}>
      <div data-mask={mask} className={`photo ${ratio}`}>
        <div data-parallax="6" className="h-full">
          <Image
            src={service.image}
            alt={service.alt}
            placeholder="blur"
            quality={70}
            sizes="(max-width: 767px) 92vw, 48vw"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <Copy service={service} className="mt-6" />
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-clip bg-linear-to-b from-linen via-ivory to-ivory">
      <div className="gutter chapter">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 data-lines className="display-lg md:col-span-8">
            Care for the body you live in now
          </h2>
          <p data-rise className="max-w-[38ch] md:col-span-4">
            Bodies change through pregnancy, birth, work, sport and time. These are the areas the
            centre proposes to support.
          </p>
        </div>

        {/* Two staggered columns on wide screens; a single ordered list on phones. */}
        <div className="mt-16 flex flex-col gap-16 md:mt-28 md:grid md:grid-cols-12 md:gap-x-8">
          <div className="contents md:col-span-5 md:block md:space-y-32">
            <Card service={prenatal} ratio="aspect-[4/5]" mask="pebble" className="order-1" />
            <Card service={pelvic} ratio="aspect-[4/5]" mask="up" className="order-3 md:ml-[18%]" />
          </div>
          <div className="contents md:col-span-6 md:col-start-7 md:block md:space-y-32 md:pt-48">
            <Card service={postnatal} ratio="aspect-[4/3]" mask="side" className="order-2" />
            <Card service={pain} ratio="aspect-[5/4]" mask="pebble" className="order-4 md:mr-[14%]" />
          </div>
        </div>

        <article className="lift relative mt-16 md:mt-32">
          <div data-mask="up" className="photo aspect-[4/3] md:aspect-[2/1]">
            <div data-parallax="8" className="h-full">
              <Image
                src={mobility.image}
                alt={mobility.alt}
                placeholder="blur"
                quality={70}
                sizes="92vw"
                className="h-full w-full object-cover object-[50%_8%]"
              />
            </div>
          </div>
          <Copy
            service={mobility}
            className="mt-6 md:glass md:absolute md:right-8 md:bottom-8 md:mt-0 md:max-w-md md:rounded-[1.75rem] md:p-8"
          />
        </article>
      </div>
    </section>
  );
}
