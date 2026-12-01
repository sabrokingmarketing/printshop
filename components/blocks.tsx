import { mailLink, site, whatsappLink } from "@/content/site";
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

/** Visit block: the address set large, hours, and ways to reach the shop. */
export function VisitBlock({ title = site.home.visitTitle, lead = site.home.visitLead }: { title?: string; lead?: string }) {
  const a = site.contact.address;
  return (
    <section aria-labelledby="visit-title" className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h2 id="visit-title" className="text-sm font-[600] uppercase tracking-[0.14em] text-accent">
            {title}
          </h2>
          <p className="mt-6 text-[clamp(2.4rem,6vw,5.2rem)] font-[450] leading-[0.98] tracking-[-0.035em]">
            {a.centre},
            <br />
            {a.suburb}, {a.town}
          </p>
          <p className="mt-6 text-lg text-white/75">
            {a.line1}, {a.line2}, {a.suburb}, {a.town}, {a.postcode}
          </p>
          <p className="mt-6 max-w-xl text-lg text-white/75">{lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <PinIcon /> Get directions
            </a>
            <a href={site.contact.phoneHref} className="btn btn-secondary">
              <PhoneIcon /> Call {site.contact.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <div className="rounded-2xl border border-white/15 p-7">
            <h3 className="flex items-center gap-2.5 font-[600]">
              <ClockIcon /> Trading hours
            </h3>
            <dl className="mt-5 divide-y divide-white/12">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-3">
                  <dt className="text-white/75">{h.days}</dt>
                  <dd className="tabular-nums font-[540]">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Closing call to action: send the print job. */
export function CloseBlock({
  title = site.home.closeTitle,
  lead = site.home.closeLead,
  email = "printing",
}: {
  title?: string;
  lead?: string;
  email?: keyof typeof site.contact.emails;
}) {
  const address = site.contact.emails[email];
  return (
    <section aria-labelledby="close-title" className="bg-accent text-ink">
      <div className="wrap flex flex-col gap-10 py-20 md:py-28">
        <h2 id="close-title" className="text-sm font-[650] uppercase tracking-[0.14em]">
          {title}
        </h2>
        <a
          href={mailLink(email, "Quote request")}
          className="group block break-words text-[clamp(1.9rem,6.6vw,6rem)] font-[480] leading-[1] tracking-[-0.04em]"
        >
          <span className="link-draw [background-size:0%_4px] group-hover:[background-size:100%_4px]">{address}</span>
          <ArrowIcon
            className="ml-3 inline h-[0.7em] w-[0.7em] align-baseline transition-transform duration-300 group-hover:translate-x-2"
            strokeWidth={1.6}
          />
        </a>
        <div className="flex flex-col gap-6 border-t border-ink/20 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-lg">{lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:shadow-[0_8px_20px_-10px_rgb(0_0_0/0.6)]">
              WhatsApp {site.contact.whatsappDisplay}
            </a>
            <a href={mailLink(email, "Quote request")} className="btn btn-secondary">
              <MailIcon /> Email for a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
