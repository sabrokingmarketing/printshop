import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/** The shop's own logo (public/logo.png) with the name beside it. */
export function Logo() {
  return (
    <Link href="/" className="logo inline-flex min-h-11 items-center gap-2.5" aria-label={`${site.name}, home`}>
      <Image src="/logo.png" alt="" width={36} height={36} priority className="logo-mark h-9 w-9 rounded-[7px]" />
      <span className="text-[1.05rem] font-[640] leading-none tracking-[-0.01em]">{site.name}</span>
    </Link>
  );
}
