import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { CloseBlock, VisitBlock } from "@/components/blocks";

export const metadata: Metadata = {
  title: "About the Shop",
  description:
    "The Cartridge Shop in Monument, Krugersdorp: printing, cartridges and stationery at affordable prices, with honest advice on printers, cartridges and print jobs.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title">
        <div className="wrap grid min-h-[calc(100svh-4rem)] items-center gap-12 py-12 md:min-h-[calc(100svh-4.5rem)] md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="enter text-sm font-[600] uppercase tracking-[0.14em] text-muted">About</p>
            <h1
              id="about-title"
              className="enter mt-5 text-[clamp(2.4rem,5.4vw,4.6rem)] font-[480] leading-[1] tracking-[-0.04em] [text-wrap:balance]"
              style={{ ["--i" as string]: 1 }}
            >
              {site.about.title}
            </h1>
            <div className="enter mt-8 flex max-w-xl flex-col gap-5 text-lg leading-relaxed text-muted" style={{ ["--i" as string]: 2 }}>
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="zoom-frame enter-photo relative col-span-2 aspect-[16/10] rounded-xl bg-surface">
              <Image src="/photos/large-format-printer.jpg" alt="A large-format printer with rolls of paper beside it" fill priority sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="zoom-frame relative aspect-square rounded-xl bg-surface">
              <Image src="/photos/colour-pencils.jpg" alt="Rows of coloured pencils" fill sizes="(max-width: 1023px) 50vw, 25vw" className="object-cover" />
            </div>
            <div className="zoom-frame relative aspect-square rounded-xl bg-white">
              <Image src="/photos/toner-cyan.jpg" alt="A cyan laser toner cartridge" fill sizes="(max-width: 1023px) 50vw, 25vw" className="object-contain p-4" />
            </div>
          </div>
        </div>
      </section>
      <VisitBlock />
      <CloseBlock />
    </>
  );
}
