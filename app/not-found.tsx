import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-brand-cream">
        <div className="mx-auto max-w-2xl px-6 py-24 text-center md:py-32">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">
            404
          </p>
          <h1 className="mb-4 font-serif text-4xl font-semibold text-brand-black md:text-5xl">
            Page not found
          </h1>
          <p className="mx-auto mb-10 max-w-md text-sm leading-relaxed text-black/60">
            The page you are looking for may have moved or no longer exists.
            Try one of these instead.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-sm bg-brand-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-black/80"
            >
              Back to home
            </Link>
            <Link
              href="/collections"
              className="rounded-sm border border-brand-black/20 px-6 py-3 text-sm font-medium text-brand-black transition-colors hover:border-brand-orange hover:text-brand-orange"
            >
              Browse collections
            </Link>
            <Link
              href="/contact"
              className="rounded-sm border border-brand-black/20 px-6 py-3 text-sm font-medium text-brand-black transition-colors hover:border-brand-orange hover:text-brand-orange"
            >
              Contact us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}