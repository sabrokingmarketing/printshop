import type { Metadata } from "next";
import { mailLink, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy (POPIA)",
  description:
    "How The Cartridge Shop handles your personal information under South Africa's Protection of Personal Information Act (POPIA).",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

export default function PrivacyPage() {
  const sections = [
    {
      h: "Who we are",
      p: [
        `${site.name} is a printing, cartridge and stationery shop at ${site.contact.address.line1}, ${site.contact.address.line2}, ${site.contact.address.suburb}, ${site.contact.address.town}. This policy explains how we handle your personal information in line with the Protection of Personal Information Act, 2013 (POPIA).`,
      ],
    },
    {
      h: "What information we collect",
      p: [
        "This website does not have forms, logins or a shop, and it does not ask you for personal information.",
        "When you contact us by phone, email or WhatsApp, we receive the details you choose to share, such as your name, phone number, email address and the files or documents you send for printing.",
      ],
    },
    {
      h: "Why we use it",
      p: [
        "We only use your information to answer your question, give you a quote, do the job you asked for and let you know when it is ready. We do not sell your information or share it with anyone for marketing.",
      ],
    },
    {
      h: "Files you send for printing",
      p: [
        "Documents you send us are used only to complete your order. Please don't send us more personal information than the job needs.",
      ],
    },
    {
      h: "Other services",
      p: [
        "If you contact us through WhatsApp, Facebook or email, those services handle your messages under their own privacy policies. Links to Google Maps and Facebook open those websites.",
      ],
    },
    {
      h: "Your rights",
      p: [
        "Under POPIA you may ask us what personal information we hold about you, ask us to correct or delete it, and object to how we use it. You may also complain to the Information Regulator of South Africa (inforegulator.org.za).",
      ],
    },
  ];

  return (
    <section aria-labelledby="privacy-title" className="py-14 md:py-20">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="text-sm font-[600] uppercase tracking-[0.14em] text-muted">Privacy</p>
          <h1 id="privacy-title" className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-[480] leading-[1] tracking-[-0.04em]">
            Privacy Policy
          </h1>
          {/* TODO: have the shop owner review this policy and add the name of the Information Officer. */}
          <div className="mt-12 flex flex-col gap-10">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-2xl font-[580] tracking-[-0.015em]">{s.h}</h2>
                {s.p.map((p) => (
                  <p key={p} className="mt-3 text-lg leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            ))}
            <div>
              <h2 className="text-2xl font-[580] tracking-[-0.015em]">Contact us about privacy</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                Email{" "}
                <a href={mailLink("orders", "Privacy request")} className="link-draw font-[560] text-ink">
                  {site.contact.emails.orders}
                </a>{" "}
                or call{" "}
                <a href={site.contact.phoneHref} className="link-draw font-[560] text-ink">
                  {site.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
