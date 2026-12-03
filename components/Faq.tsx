import Image from "next/image";

import { FaqList } from "@/components/FaqList";
import { PhoneIcon } from "@/components/Icons";
import { faqs } from "@/lib/content";
import { photo } from "@/lib/images";
import { site } from "@/lib/site";

/** extra: Fragen nur für diese Seite, vor den allgemeinen */
export function Faq({ extra = [] }: { extra?: { q: string; a: string }[] }) {
  const tall = photo("startseite", "landsbergBayertor");
  const place = [site.address.street, `${site.address.postalCode} ${site.address.locality}`].filter(Boolean).join(", ");
  const branch = `${site.branch.street}, ${site.branch.postalCode} ${site.branch.locality}`;

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface-soft pt-10 pb-section lg:pb-0">
      <div className="page-x mx-auto grid max-w-page gap-xxl lg:grid-cols-12 lg:gap-lg">
        {/* Bild: auf dem Smartphone zuerst. Oben verankert statt zentriert, sonst wandert es beim Aufklappen einer Antwort mit */}
        <div className="relative pb-xxl lg:order-2 lg:col-span-6 lg:col-start-7 lg:self-start lg:py-section">
          <div className="lg:sticky lg:top-[calc(var(--spacing-nav)+var(--spacing-xl))]">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface-card lg:aspect-[1/1]">
              <Image src={tall.src} alt={tall.alt} fill sizes="(min-width: 1024px) 60vw, 160vw" placeholder="blur" className="object-cover object-[60%_50%]" />
            </div>
          </div>
        </div>

        <div className="lg:order-1 lg:col-span-5 lg:py-section">
          <h2 id="faq-title" data-reveal className="text-display-md lg:text-display-lg">
            Häufige Fragen
          </h2>
          <div className="mt-xxl">
            <FaqList items={[...extra, ...faqs]} name="faq" start={2} />
          </div>

          <div className="mt-xxl flex flex-col gap-sm sm:flex-row sm:items-center sm:gap-lg">
            <a href={site.phone.href} className="btn btn-primary w-full sm:w-auto">
              <PhoneIcon className="size-4" />
              Jetzt anrufen
            </a>
            <a href="#kontakt-formular" className="link link-underlined inline-flex min-h-11 items-center justify-center text-title-sm text-ink">
              Frage schriftlich stellen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
