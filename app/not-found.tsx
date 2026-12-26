import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[85svh] place-items-center overflow-hidden pt-24">
      <div className="aurora" aria-hidden><i /><i /></div>
      <div className="wrap max-w-2xl">
        <p className="gradient-text text-8xl font-semibold tracking-tight sm:text-9xl">404</p>
        <h1 className="mt-4 text-4xl">No route matches this address</h1>
        <p className="mt-4 text-lg text-muted">The page may have moved when this site was rebuilt. The home page links to everything.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-main">Go home</Link><Link href="/projects/" className="btn btn-line">View projects</Link></div>
      </div>
    </section>
  );
}
