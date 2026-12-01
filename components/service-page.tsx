import Image from "next/image";
import { mailLink, site, whatsappLink, type ServiceKey } from "@/content/site";
import { CloseBlock, VisitBlock } from "./blocks";
import { ServiceGrid } from "./service-grid";

export function ServicePage({ service }: { service: ServiceKey }) {
  const s = site.services[service];
  const emailKey = s.email;
  const steps = [
    { n: "01", title: "Send it to us", text: `Email ${site.contact.emails[emailKey]} or WhatsApp ${site.contact.whatsappDisplay}. You can also just walk in.` },
    { n: "02", title: "Get a quote", text: "We'll tell you the price and when it will be ready." },
    { n: "03", title: "Collect at the shop", text: `${site.contact.address.line1}, ${site.contact.address.suburb}, ${site.contact.address.town}.` },
  ];

  return (
    <>
      {/* HERO */}
      <section aria-labelledby="page-title">
        <div className="wrap grid min-h-[calc(100svh-4rem)] items-center gap-10 py-10 md:min-h-[calc(100svh-4.5rem)] md:py-14 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="enter text-sm font-[600] uppercase tracking-[0.14em] text-muted" style={{ ["--i" as string]: 0 }}>
              {s.name} · {site.contact.address.town}
            </p>
            <h1
              id="page-title"
              className="enter mt-5 text-[clamp(2.4rem,5.6vw,4.8rem)] font-[480] leading-[1] tracking-[-0.04em] [text-wrap:balance]"
              style={{ ["--i" as string]: 1 }}
            >
              {s.title}
            </h1>
            <p className="enter mt-6 max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl" style={{ ["--i" as string]: 2 }}>
              {s.intro}
            </p>
            <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: 3 }}>
              <a href={whatsappLink(`Hi The Cartridge Shop, I'd like a quote for ${s.name.toLowerCase()}:`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                WhatsApp for a quote
              </a>
              <a href={mailLink(emailKey, `${s.name} quote`)} className="btn btn-secondary">
                Email {site.contact.emails[emailKey]}
              </a>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="crop-marks enter-photo">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-white lg:aspect-[4/5]">
                <Image
                  src={s.photo}
                  alt={s.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className={service === "cartridges" ? "object-contain p-8" : "object-cover"}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section aria-labelledby="items-title" className="border-t border-line bg-surface py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-[600] uppercase tracking-[0.14em] text-muted">
                {s.items.length} services
              </p>
              <h2 id="items-title" className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-[480] leading-[1.02] tracking-[-0.035em]">
                What you can get at the shop
              </h2>
            </div>
            <p className="max-w-md text-lg text-muted [text-wrap:balance] md:text-right">{s.priceListNote}</p>
          </div>
          <ServiceGrid
            items={s.items}
            ctaHref={whatsappLink(`Hi The Cartridge Shop, I'm looking for help with ${s.name.toLowerCase()}:`)}
            ctaLabel="WhatsApp us and ask"
            ctaExternal
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="steps-title" className="py-20 md:py-28">
        <div className="wrap">
          <h2 id="steps-title" className="max-w-2xl text-[clamp(2rem,4vw,3.2rem)] font-[480] leading-[1.02] tracking-[-0.035em]">
            How ordering works
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((st) => (
              <li key={st.n} className="border-t-2 border-ink pt-6">
                <span className="text-[clamp(2.4rem,4vw,3.4rem)] font-[420] leading-none tracking-[-0.04em] text-ink/30">{st.n}</span>
                <h3 className="mt-4 text-xl font-[580]">{st.title}</h3>
                <p className="mt-2 text-muted">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <VisitBlock />
      <CloseBlock email={emailKey} title={`Ask about ${s.name.toLowerCase()}`} lead="Tell us what you need and we'll come back to you with a price." />
    </>
  );
}
