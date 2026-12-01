import Image from "next/image";
import Link from "next/link";
import { mailLink, nav, site } from "@/content/site";
import { Logo } from "./logo";

export function Footer() {
  const a = site.contact.address;
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-white/75">{site.tagline}</p>
          <a
            href={site.contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 self-start text-white/85 hover:text-white"
          >
            <Image src="/icons/facebook.svg" alt="" width={22} height={22} />
            <span className="link-draw">Find us on Facebook</span>
          </a>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-[600] uppercase tracking-[0.12em] text-white/60">Visit</h2>
          <address className="not-italic leading-relaxed text-white/90">
            {a.line1}
            <br />
            {a.line2}
            <br />
            {a.suburb}, {a.town}, {a.postcode}
          </address>
          <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-accent">
            <span className="link-draw">Get directions</span>
          </a>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-[600] uppercase tracking-[0.12em] text-white/60">Contact</h2>
          <ul className="flex flex-col text-white/90">
            <li>
              <a href={site.contact.phoneHref} className="inline-flex min-h-11 items-center">
                <span className="link-draw">Tel {site.contact.phoneDisplay}</span>
              </a>
            </li>
            <li className="flex min-h-11 items-center text-white/70">Fax {site.contact.faxDisplay}</li>
            <li>
              <a href={mailLink("printing")} className="inline-flex min-h-11 items-center break-all">
                <span className="link-draw">{site.contact.emails.printing}</span>
              </a>
            </li>
            <li>
              <a href={mailLink("orders")} className="inline-flex min-h-11 items-center break-all">
                <span className="link-draw">{site.contact.emails.orders}</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-[600] uppercase tracking-[0.12em] text-white/60">Hours</h2>
          <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-white/90">
            {site.hours.map((h) => (
              <div key={h.days} className="contents">
                <dt>{h.days}</dt>
                <dd className="tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-4 py-6 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-11 items-center hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>
          <p>© {site.name}</p>
        </div>
        <p className="wrap pb-24 text-xs leading-relaxed text-white/45 md:pb-8">
          Photos via Wikimedia Commons:{" "}
          {site.credits.map((c, i) => `${c.by} (${c.licence})${i < site.credits.length - 1 ? ", " : "."}`)}
        </p>
      </div>
    </footer>
  );
}
