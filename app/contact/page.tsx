import type { Metadata } from "next";
import Image from "next/image";
import { mailLink, site, whatsappLink } from "@/content/site";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact & Trading Hours",
  description:
    "Contact The Cartridge Shop: Shop 14, Anthos Centre, 244 Voortrekker Road, Monument, Krugersdorp. Tel 011 954 0637, WhatsApp 083 425 9307. Open Monday to Saturday.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  const c = site.contact;
  const a = c.address;
  const cards = [
    { icon: PhoneIcon, label: "Phone", value: c.phoneDisplay, href: c.phoneHref, note: `Fax ${c.faxDisplay}` },
    { icon: null, label: "WhatsApp", value: c.whatsappDisplay, href: whatsappLink(), note: "Send files, photos or your printer model", external: true },
    { icon: MailIcon, label: "Printing", value: c.emails.printing, href: mailLink("printing"), note: "Print jobs and quotes" },
    { icon: MailIcon, label: "Cartridges & stationery", value: c.emails.orders, href: mailLink("orders"), note: "Orders and quotes" },
  ];

  return (
    <section aria-labelledby="contact-title" className="py-12 md:py-16">
      <div className="wrap">
        <p className="enter text-sm font-[600] uppercase tracking-[0.14em] text-muted">Contact</p>
        <h1
          id="contact-title"
          className="enter mt-5 max-w-4xl text-[clamp(2.4rem,5.6vw,4.8rem)] font-[480] leading-[1] tracking-[-0.04em]"
          style={{ ["--i" as string]: 1 }}
        >
          Contact The Cartridge Shop in Krugersdorp
        </h1>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <li key={card.label}>
                <a
                  href={card.href}
                  {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card-link flex h-full flex-col gap-3 rounded-2xl border border-line bg-white p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent" aria-hidden="true">
                    {Icon ? <Icon /> : <Image src="/icons/whatsapp.svg" alt="" width={22} height={22} />}
                  </span>
                  <span className="text-sm font-[600] uppercase tracking-[0.1em] text-muted">{card.label}</span>
                  <span className="break-all text-xl font-[560] tracking-[-0.01em]">{card.value}</span>
                  <span className="text-muted">{card.note}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="on-dark flex flex-col gap-5 rounded-2xl bg-ink p-8 text-white md:p-10">
            <h2 className="flex items-center gap-2.5 font-[600]">
              <PinIcon /> Address
            </h2>
            <address className="text-[clamp(1.6rem,3vw,2.4rem)] font-[460] not-italic leading-[1.1] tracking-[-0.02em]">
              {a.line1}
              <br />
              {a.line2}
              <br />
              {a.suburb}, {a.town}, {a.postcode}
            </address>
            <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-auto self-start">
              Get directions
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-white p-8 md:p-10">
            <h2 className="flex items-center gap-2.5 font-[600]">
              <ClockIcon /> Trading hours
            </h2>
            <dl className="mt-5 divide-y divide-line">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-4 text-lg">
                  <dt className="text-muted">{h.days}</dt>
                  <dd className="tabular-nums font-[560]">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
