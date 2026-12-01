import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Printing, Copying, Binding & Laminating",
  description:
    "Printing in Krugersdorp: black-and-white and colour copies from A4 to A0 posters, binding, laminating, design and emailing. Email or WhatsApp your file for a quote.",
  alternates: { canonical: "/printing" },
  openGraph: { url: "/printing" },
};

export default function Page() {
  return <ServicePage service="printing" />;
}
