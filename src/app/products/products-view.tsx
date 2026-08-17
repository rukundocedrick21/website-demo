"use client";

import { useMemo, useState } from "react";
import { useQuery } from "convex/react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { ProductCard } from "@/components/product-card";
import { CATEGORY_ORDER } from "@/lib/categories";
import { cn } from "@/lib/utils";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export function ProductsView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const category = params.get("category") ?? "All";
  const search = params.get("search") ?? "";
  const [sort, setSort] = useState("featured");

  const products = useQuery(api.products.list, {
    category: category === "All" ? undefined : category,
    search: search || undefined,
  });

  const sorted = useMemo(() => {
    if (!products) return undefined;
    const copy = [...products];
    switch (sort) {
      case "price-asc":
        return copy.sort((a, b) => a.price - b.price);
      case "price-desc":
        return copy.sort((a, b) => b.price - a.price);
      case "rating":
        return copy.sort((a, b) => b.rating - a.rating);
      default:
        return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [products, sort]);

  const setCategory = (next: string) => {
    const sp = new URLSearchParams(params.toString());
    if (next === "All") sp.delete("category");
    else sp.set("category", next);
    router.push(`${pathname}?${sp.toString()}`);
  };

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">
          {search ? `Results for "${search}"` : category !== "All" ? category : "All products"}
        </h1>
        <p className="mt-1.5 text-sm text-ink-soft">
          {sorted ? `${sorted.length} product${sorted.length === 1 ? "" : "s"}` : "Loading…"}
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="lg:w-56 lg:shrink-0">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-soft">
            Category
          </p>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
            {["All", ...CATEGORY_ORDER].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-left text-sm font-semibold transition lg:rounded-lg",
                  category === c
                    ? "bg-sage-500 text-cream"
                    : "bg-paper text-ink-soft hover:bg-sage-50 hover:text-ink border border-sage-100 lg:border-0"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-5 flex items-center justify-end gap-2">
            <SlidersHorizontal size={14} className="text-ink-soft" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-sage-100 bg-paper px-3 py-1.5 text-sm font-semibold text-ink outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {sorted === undefined ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4.4] animate-pulse rounded-[var(--radius-card)] bg-sage-100/60" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-10 text-center text-sm text-ink-soft">
              No products match your filters yet. Try a different category or
              search term.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {sorted.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
