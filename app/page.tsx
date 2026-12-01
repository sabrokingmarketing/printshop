import Image from "next/image";
import Link from "next/link";
import { mailLink, site, whatsappLink } from "@/content/site";
import { CloseBlock, VisitBlock } from "@/components/blocks";
import { ArrowIcon, CheckIcon, ClockIcon, DropIcon, PenIcon, PrinterIcon } from "@/components/icons";

const offer = [
  { key: "printing", icon: PrinterIcon, photo: "/photos/large-format-print.jpg", alt: "Large black numbers printed on a metal sign" },
  { key: "cartridges", icon: DropIcon, photo: "/photos/toner-black.jpg", alt: "A black laser toner cartridge" },
  { key: "stationery", icon: PenIcon, photo: "/photos/fountain-pen.jpg", alt: "A fountain pen writing on lined paper" },
] as const;

export default function Home() {
  const h = site.home;
  const printing = site.services.printing;
  const cartridges = site.services.cartridges;

  return (
    <>
      {/* HERO */}
      <section aria-labelledby="hero-title" className="relative">
        <div className="wrap grid min-h-[calc(100svh-4rem)] items-center gap-10 py-10 md:min-h-[calc(100svh-4.5rem)] md:py-14 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="enter flex items-center gap-2 text-sm font-[600] uppercase tracking-[0.14em] text-muted" style={{ ["--i" as string]: 0 }}>
              <span className="inline-block h-2 w-2 rounded-full bg-accent ring-1 ring-ink/20" aria-hidden="true" />
              {h.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="enter mt-5 text-[clamp(2.6rem,6.2vw,5.4rem)] font-[480] leading-[0.98] tracking-[-0.04em] [text-wrap:balance]"
              style={{ ["--i" as string]: 1 }}
            >
              {h.title}
            </h1>
            <p className="enter mt-6 max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl" style={{ ["--i" as string]: 2 }}>
              {h.lead}
            </p>
            <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: 3 }}>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                WhatsApp your print job
              </a>
              <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Get directions
              </a>
            </div>
            <p className="enter mt-8 flex items-center gap-2.5 text-[0.95rem] text-muted" style={{ ["--i" as string]: 4 }}>
              <ClockIcon width={18} height={18} />
              Mon–Fri {site.hours[0].time.replace(" – ", "–")} · Sat {site.hours[1].time.replace(" – ", "–")}
            </p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="crop-marks enter-photo">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-surface lg:aspect-[4/5]">
                <Image
                  src="/photos/large-format-printer.jpg"
                  alt="A large-format printer with rolls of paper beside it"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <VisitBlock />

      {/* OFFER */}
      <section aria-labelledby="offer-title" className="py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="offer-title" className="max-w-2xl text-[clamp(2rem,4.4vw,3.6rem)] font-[480] leading-[1.02] tracking-[-0.035em]">
              {h.offerTitle}
            </h2>
            <p className="max-w-sm text-lg text-muted">Walk in with a file, an empty cartridge or a school list.</p>
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {offer.map(({ key, icon: Icon, photo, alt }) => {
              const s = site.services[key];
              return (
                <li key={key}>
                  <Link href={`/${s.slug}`} className="card-link group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                    <div className="zoom-frame relative aspect-[4/3] bg-surface">
                      <Image src={photo} alt={alt} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-7">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent" aria-hidden="true">
                        <Icon />
                      </span>
                      <h3 className="text-2xl font-[560] tracking-[-0.02em]">{s.name}</h3>
                      <p className="text-muted">{s.summary}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-4 font-[560]">
                        See {s.name.toLowerCase()}
                        <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* PRINTING */}
      <section aria-labelledby="printing-title" className="border-t border-line bg-surface py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="printing-title" className="text-[clamp(2rem,4.4vw,3.6rem)] font-[480] leading-[1.02] tracking-[-0.035em]">
              {h.printingTitle}
            </h2>
            <p className="mt-6 text-lg text-muted">{h.printingLead}</p>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {printing.items.map((i) => (
                <li key={i.name} className="flex items-center gap-3 text-[1.05rem]">
                  <CheckIcon className="shrink-0" />
                  {i.name}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={mailLink("printing", "Print quote")} className="btn btn-primary">
                Email for a print quote
              </a>
              <Link href="/printing" className="btn btn-secondary">
                See printing services
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-4 lg:col-span-7">
            <div className="zoom-frame relative col-span-6 aspect-[16/10] rounded-xl bg-paper sm:col-span-4 sm:row-span-2 sm:aspect-auto">
              <Image src="/photos/binding-machine.jpg" alt="A comb binding machine with a bound document" fill sizes="(max-width: 639px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="zoom-frame relative col-span-3 aspect-square rounded-xl bg-paper sm:col-span-2">
              <Image src="/photos/laminating.jpg" alt="Laminating film running through a laminating machine" fill sizes="(max-width: 639px) 50vw, 20vw" className="object-cover" />
            </div>
            <div className="zoom-frame relative col-span-3 aspect-square rounded-xl bg-paper sm:col-span-2">
              <Image src="/photos/press-operator.jpg" alt="A gloved hand at the controls of a printing press" fill sizes="(max-width: 639px) 50vw, 20vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* CARTRIDGES */}
      <section aria-labelledby="cartridges-title" className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="crop-marks">
              <div className="zoom-frame relative aspect-[4/3] rounded-[6px] bg-white">
                <Image src="/photos/toner-cyan.jpg" alt="A cyan laser toner cartridge" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-contain p-6" />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <h2 id="cartridges-title" className="text-[clamp(2rem,4.4vw,3.6rem)] font-[480] leading-[1.02] tracking-[-0.035em]">
              {h.cartridgeTitle}
            </h2>
            <p className="mt-6 text-lg text-muted">{h.cartridgeLead}</p>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {cartridges.items.map((i) => (
                <div key={i.name} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-[600]">{i.name}</dt>
                  <dd className="text-muted">{i.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink("Hi The Cartridge Shop, I need a cartridge for this printer model:")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                WhatsApp your printer model
              </a>
              <Link href="/cartridges" className="btn btn-secondary">
                See cartridges
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSE */}
      <CloseBlock />
    </>
  );
}
