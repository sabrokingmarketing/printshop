import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-6 py-20">
      <p className="text-sm font-[600] uppercase tracking-[0.14em] text-muted">Page not found</p>
      <h1 className="text-[clamp(2.4rem,5vw,4rem)] font-[480] leading-[1] tracking-[-0.04em]">This page isn&apos;t here</h1>
      <Link href="/" className="btn btn-primary">
        Go to the home page
      </Link>
    </section>
  );
}
