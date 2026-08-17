"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { ChevronRight, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import { ProductVisual } from "@/components/product-visual";
import { ProductCard } from "@/components/product-card";
import { StarRating } from "@/components/star-rating";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice } from "@/lib/utils";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = useQuery(api.products.getBySlug, { slug });
  const related = useQuery(
    api.products.list,
    product ? { category: product.category } : "skip"
  );

  const { currentUser } = useCurrentUser();
  const addToCart = useMutation(api.cart.add);
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (product === undefined) {
    return (
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-[var(--radius-card)] bg-sage-100/60" />
          <div className="space-y-3">
            <div className="h-6 w-1/3 animate-pulse rounded bg-sage-100/60" />
            <div className="h-9 w-2/3 animate-pulse rounded bg-sage-100/60" />
            <div className="h-24 w-full animate-pulse rounded bg-sage-100/60" />
          </div>
        </div>
      </div>
    );
  }

  if (product === null) {
    return (
      <div className="container-shell py-20 text-center">
        <h1 className="text-2xl font-extrabold text-ink">Product not found</h1>
        <p className="mt-2 text-sm text-ink-soft">
          It may have been removed by the seller.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const handleAdd = async () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    await addToCart({ userId: currentUser._id, productId: product._id, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="container-shell py-10 md:py-14">
      <nav className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
        <Link href="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={12} />
        <Link href="/products" className="hover:text-ink">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <ProductVisual
          icon={product.image}
          category={product.category}
          className="aspect-square w-full"
          iconClassName="h-28 w-28"
        />

        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-sage-500">
            {product.category}
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-ink">
            {product.name}
          </h1>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} className="mt-3" size={15} />

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-ink">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-ink-soft/60 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-soft">
            {product.description}
          </p>

          <p className="mt-5 text-sm font-semibold">
            {product.stock > 0 ? (
              <span className="text-sage-600">In stock — {product.stock} left</span>
            ) : (
              <span className="text-red-600">Out of stock</span>
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-sage-100">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-11 w-11 place-items-center text-ink-soft hover:text-ink"
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                className="grid h-11 w-11 place-items-center text-ink-soft hover:text-ink"
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={product.stock === 0}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-sage-500 px-6 py-3 text-sm font-bold text-cream transition hover:bg-sage-600 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              <ShoppingCart size={16} />
              {added ? "Added to cart" : "Add to cart"}
            </button>
          </div>

          <div className="mt-8 space-y-3 border-t border-sage-100 pt-6">
            <p className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
              <Truck size={14} className="text-sage-500" /> Free shipping on orders over $50
            </p>
            <p className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
              <ShieldCheck size={14} className="text-sage-500" /> 30-day hassle-free returns
            </p>
          </div>
        </div>
      </div>

      {related && related.filter((p) => p._id !== product._id).length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-xl font-extrabold tracking-tight text-ink">
            You might also like
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {related
              .filter((p) => p._id !== product._id)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
