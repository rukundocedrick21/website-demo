import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="container-shell py-14 md:py-20">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-sage-900 px-8 py-12 md:px-16 md:py-16">
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sage-500/20"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-sage-500/10"
        />

        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cream/80">
              Special offer
            </span>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight text-cream sm:text-4xl">
              Up to 50% off, for a limited time
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/60">
              Selected items across every category are discounted this week
              only. Grab the best deals before they&apos;re gone.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage-500 px-6 py-3 text-sm font-bold text-cream transition hover:bg-sage-400"
            >
              Shop the sale <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid h-36 w-36 shrink-0 place-items-center rounded-[2rem] bg-cream/10 md:h-44 md:w-44">
            <Gift size={56} strokeWidth={1.2} className="text-cream" />
          </div>
        </div>
      </div>
    </section>
  );
}
