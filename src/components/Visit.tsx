import { links, site, whatsappGreeting } from "@/lib/site";
import { Magnetic } from "./Magnetic";

export function Visit() {
  return (
    <section id="visit" className="relative bg-ivory">
      <div className="gutter chapter grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 data-lines className="display-lg">
            Find us in Indiranagar
          </h2>
          <address data-rise className="mt-9 text-[1.45rem] leading-normal not-italic">
            {site.address.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <p data-rise className="mt-5 max-w-[36ch]">
            Look for Star Dental Clinic; the centre is on the first floor. Please call ahead to
            confirm opening hours.
          </p>
          <div data-rise className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <a href={links.directions} target="_blank" rel="noopener" className="btn btn-dark">Get directions</a>
            </Magnetic>
            <a href={links.call} className="btn btn-line">Call {site.phoneDisplay}</a>
            <a href={links.whatsapp(whatsappGreeting)} target="_blank" rel="noopener" className="btn btn-line">WhatsApp us</a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div data-mask="pebble" className="photo relative h-[26rem] bg-sage/40 lg:h-[40rem]">
            <p className="absolute inset-0 grid place-items-center p-10 text-center">
              <a href={links.listing} target="_blank" rel="noopener" className="link font-semibold">Open the map in Google Maps</a>
            </p>
            <iframe
              src={links.mapEmbed}
              title={`Google Map showing ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 sepia-[0.35] saturate-[0.7]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
