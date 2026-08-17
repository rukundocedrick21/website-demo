import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/categories";
import { ProductVisual } from "./product-visual";

export function CategoriesGrid() {
  return (
    <section className="container-shell py-14 md:py-20">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Shop by category
        </h2>
        <Link
          href="/products"
          className="hidden items-center gap-1 text-sm font-bold text-sage-600 hover:text-sage-700 sm:flex"
        >
          View all categories <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-6">
        {CATEGORY_ORDER.map((category) => {
          const meta = CATEGORY_META[category];
          return (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group flex flex-col items-center gap-3 text-center"
            >
              <ProductVisual
                icon={meta.icon}
                category={category}
                className="h-16 w-16 rounded-full transition group-hover:-translate-y-1 sm:h-20 sm:w-20"
                iconClassName="h-7 w-7 sm:h-8 sm:w-8"
              />
              <span className="text-xs font-bold text-ink-soft group-hover:text-ink sm:text-sm">
                {category}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
