import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "Ink & Laser Cartridges: Original and Generic",
  description:
    "Ink and laser printer cartridges in Krugersdorp: original, remanufactured and generic, plus refills. WhatsApp your printer model and we'll find the right cartridge.",
  alternates: { canonical: "/cartridges" },
  openGraph: { url: "/cartridges" },
};

export default function Page() {
  return <ServicePage service="cartridges" />;
}
