import Link from "next/link";
import { ArrowRight, Backpack, Headphones, Leaf, Watch } from "lucide-react";

const AVATAR_COLORS = ["#5f7245", "#a3752c", "#8a5fa3", "#3d7ea6"];

export function Hero() {
  return (
    <section className="border-b border-sage-100 bg-cream">
      <div className="container-shell grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1fr_0.9fr]">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-sage-700">
            <Leaf size={12} /> New arrivals weekly
          </span>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Discover the best products for everyday life
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
            Explore a curated range of electronics, fashion, home, and beauty
            essentials at honest prices. Shop now and enjoy deals refreshed
            every week.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-sage-500 px-6 py-3 text-sm font-bold text-cream transition hover:bg-sage-600"
            >
              Shop now <ArrowRight size={15} />
            </Link>
            <Link
              href="/products?category=Electronics"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-bold text-ink transition hover:border-ink/30"
            >
              Explore deals
            </Link>
          </div>

          <div className="mt-9 flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {AVATAR_COLORS.map((color, i) => (
                <span
                  key={i}
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-cream text-[11px] font-bold text-cream"
                  style={{ background: color }}
                >
                  {String.fromCharCode(65 + i)}
                </span>
              ))}
            </div>
            <p className="text-sm text-ink-soft">
              Trusted by <span className="font-bold text-ink">10,000+</span>{" "}
              happy customers
            </p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
          <div className="absolute inset-x-4 bottom-0 top-10 rounded-[2.5rem] bg-sage-100" />
          <div className="absolute bottom-8 left-1/2 h-8 w-[85%] -translate-x-1/2 rounded-full bg-sage-900/10 blur-md" />

          <div className="absolute bottom-16 left-1/2 flex h-56 w-40 -translate-x-1/2 flex-col items-center justify-end rounded-[1.75rem] bg-sage-500 pb-6 shadow-2xl shadow-sage-900/25 animate-float-slow">
            <Backpack size={46} strokeWidth={1.3} className="text-cream" />
          </div>

          <div className="absolute right-6 top-6 grid h-20 w-20 place-items-center rounded-3xl bg-paper shadow-xl shadow-sage-900/10">
            <Headphones size={30} strokeWidth={1.4} className="text-sage-600" />
          </div>

          <div className="absolute left-2 top-24 grid h-16 w-16 place-items-center rounded-full bg-pastel-sand shadow-lg shadow-sage-900/10">
            <Watch size={22} strokeWidth={1.4} className="text-[#6b551f]" />
          </div>

          <div className="absolute bottom-6 right-2 rounded-2xl bg-paper px-4 py-3 text-center shadow-xl shadow-sage-900/10">
            <p className="text-lg font-extrabold text-sage-600">50%</p>
            <p className="text-[10px] font-semibold uppercase text-ink-soft">off today</p>
          </div>
        </div>
      </div>
    </section>
  );
}
