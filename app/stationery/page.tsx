import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";

export const metadata: Metadata = {
  title: "School & Office Stationery",
  description:
    "Back-to-school and back-to-work stationery in Krugersdorp: pens, office supplies and everyday items at affordable prices. Bring your school list to the shop.",
  alternates: { canonical: "/stationery" },
  openGraph: { url: "/stationery" },
};

export default function Page() {
  return <ServicePage service="stationery" />;
}
