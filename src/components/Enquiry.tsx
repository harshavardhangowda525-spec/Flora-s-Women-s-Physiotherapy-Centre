import Image from "next/image";
import enquire from "@/photos/enquire.jpg";
import { links, site, whatsappGreeting } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";

export function Enquiry() {
  return (
    <section id="enquire" className="relative overflow-clip bg-champagne/60">
      <div className="relative h-[52svh] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <div data-parallax="6" className="h-full">
          <Image
            src={enquire}
            alt="A woman resting in a woven lounge chair by a tall curtain"
            placeholder="blur"
            quality={80}
            sizes="(max-width: 1023px) 160vw, 100vw"
            className="h-full w-full object-cover object-[62%_40%] lg:object-[0%_40%]"
          />
        </div>
      </div>

      <div className="gutter relative -mt-24 pb-16 lg:mt-0 lg:flex lg:min-h-svh lg:items-center lg:py-32">
        <div className="glass w-full rounded-[2rem] p-6 sm:p-10 lg:max-w-[41rem] lg:p-12">
          <h2 data-lines className="display-lg lg:text-[4rem]">
            Begin with a hello
          </h2>
          <p className="mt-4 max-w-[46ch]">
            Tell us a little and we’ll open WhatsApp with your message ready to send. Prefer to
            talk? Call{" "}
            <a href={links.call} className="link font-semibold whitespace-nowrap">
              {site.phoneDisplay}
            </a>{" "}
            or{" "}
            <a href={links.whatsapp(whatsappGreeting)} target="_blank" rel="noopener" className="link font-semibold">
              start a blank chat
            </a>
            .
          </p>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
