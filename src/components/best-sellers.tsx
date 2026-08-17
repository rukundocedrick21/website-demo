"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { ArrowRight } from "lucide-react";
import { api } from "../../convex/_generated/api";
import { ProductCard } from "./product-card";

export function BestSellers() {
  const products = useQuery(api.products.featured);

  return (
    <section className="bg-cream-soft py-14 md:py-20">
      <div className="container-shell">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Best selling products
          </h2>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-bold text-sage-600 hover:text-sage-700 sm:flex"
          >
            View all products <ArrowRight size={14} />
          </Link>
        </div>

        {products === undefined ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="aspect-[3/4.4] animate-pulse rounded-[var(--radius-card)] bg-sage-100/60" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
