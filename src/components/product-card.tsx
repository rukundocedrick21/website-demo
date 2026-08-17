"use client";

import Link from "next/link";
import { useMutation } from "convex/react";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { api } from "../../convex/_generated/api";
import type { Doc } from "../../convex/_generated/dataModel";
import { ProductVisual } from "./product-visual";
import { StarRating } from "./star-rating";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice, cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Doc<"products"> }) {
  const { currentUser } = useCurrentUser();
  const addToCart = useMutation(api.cart.add);
  const [saved, setSaved] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = async () => {
    if (!currentUser) {
      window.location.href = "/login";
      return;
    }
    await addToCart({ userId: currentUser._id, productId: product._id, quantity: 1 });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="group flex flex-col rounded-[var(--radius-card)] bg-paper border border-sage-100 p-3 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-sage-900/5">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square rounded-[calc(var(--radius-card)-6px)] overflow-hidden mb-3"
      >
        <ProductVisual
          icon={product.image}
          category={product.category}
          className="h-full w-full"
          iconClassName="h-14 w-14 md:h-16 md:w-16"
        />
        {product.compareAtPrice && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-sage-500 px-2.5 py-1 text-[11px] font-bold text-cream">
            -{Math.round(100 - (product.price / product.compareAtPrice) * 100)}%
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setSaved((s) => !s);
          }}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-paper/90 text-ink-soft shadow-sm transition hover:text-sage-600"
        >
          <Heart size={15} className={cn(saved && "fill-sage-500 text-sage-500")} />
        </button>
      </Link>

      <Link href={`/products/${product.slug}`} className="flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-sage-500">
          {product.category}
        </p>
        <h3 className="mt-0.5 line-clamp-1 font-bold text-ink">{product.name}</h3>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} className="mt-1.5" />
      </Link>

      <div className="mt-2.5 flex items-center gap-2">
        <span className="font-extrabold text-ink">{formatPrice(product.price)}</span>
        {product.compareAtPrice && (
          <span className="text-sm text-ink-soft/60 line-through">
            {formatPrice(product.compareAtPrice)}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={handleAdd}
        disabled={product.stock === 0}
        className={cn(
          "mt-3 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50",
          justAdded
            ? "bg-sage-700 text-cream"
            : "bg-sage-500 text-cream hover:bg-sage-600"
        )}
      >
        <ShoppingCart size={15} />
        {product.stock === 0 ? "Out of stock" : justAdded ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
