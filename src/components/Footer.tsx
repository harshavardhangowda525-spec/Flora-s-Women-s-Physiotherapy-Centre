import { links, navigation, site, whatsappGreeting } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-clip rounded-t-[2.5rem] bg-sage-deep text-ivory">
      <div className="gutter pt-20 pb-10 lg:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="display-md max-w-[18ch] leading-tight font-light md:col-span-6">
            Women-owned. LGBTQ+ friendly. Here for every stage of life.
          </p>
          <nav aria-label="Footer" className="md:col-span-2 md:col-start-8">
            <ul className="space-y-2">
              {navigation.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} className="link link-quiet">{label}</a></li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2 md:col-span-3">
            <li><a href={links.call} className="link link-quiet">{site.phoneDisplay}</a></li>
            <li><a href={links.whatsapp(whatsappGreeting)} target="_blank" rel="noopener" className="link link-quiet">WhatsApp</a></li>
            <li><a href={links.directions} target="_blank" rel="noopener" className="link link-quiet">Directions</a></li>
            <li><a href="#enquire" className="link link-quiet">Book an appointment</a></li>
          </ul>
        </div>

        <p aria-hidden data-wordmark className="mt-16 text-[38vw] leading-[0.98] -ml-[0.04em] font-extralight tracking-[-0.05em] text-champagne select-none lg:mt-24">
          Flora’s
        </p>

        <div className="mt-8 grid gap-3 border-t border-ivory/20 pt-6 text-base text-ivory/80 md:grid-cols-2">
          <p>© {site.name}</p>
          <p className="md:text-right">
            Photographs are representative stock images from Pexels and do not show the clinic, its
            team or its patients. This site is for information and is not medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
