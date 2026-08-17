"use client";

import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import { ProductVisual } from "@/components/product-visual";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice } from "@/lib/utils";

export default function SellerProductsPage() {
  const { currentUser } = useCurrentUser();
  const products = useQuery(
    api.products.listBySeller,
    currentUser ? { sellerId: currentUser._id } : "skip"
  );
  const removeProduct = useMutation(api.products.remove);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-bold text-ink">
          {products ? `${products.length} product${products.length === 1 ? "" : "s"}` : "My products"}
        </h2>
        <Link
          href="/seller/products/new"
          className="flex items-center gap-1.5 rounded-full bg-sage-500 px-4 py-2 text-sm font-bold text-cream hover:bg-sage-600"
        >
          <PlusCircle size={15} /> Add product
        </Link>
      </div>

      {products === undefined ? (
        <p className="text-sm text-ink-soft">Loading…</p>
      ) : products.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-14 text-center">
          <p className="font-bold text-ink">No products yet</p>
          <p className="mt-1 text-sm text-ink-soft">Add your first product to start selling.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-sage-100 bg-paper">
          <ul className="divide-y divide-sage-100">
            {products.map((p) => (
              <li key={p._id} className="flex items-center gap-4 p-4">
                <ProductVisual icon={p.image} category={p.category} className="h-14 w-14 shrink-0" iconClassName="h-6 w-6" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-ink">{p.name}</p>
                  <p className="text-xs text-ink-soft">{p.category} · {p.stock} in stock</p>
                </div>
                <span className="hidden shrink-0 font-extrabold text-ink sm:block">{formatPrice(p.price)}</span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Link
                    href={`/seller/products/${p._id}/edit`}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-sage-50 hover:text-ink"
                    aria-label="Edit product"
                  >
                    <Pencil size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Delete "${p.name}"? This can't be undone.`)) {
                        removeProduct({ productId: p._id });
                      }
                    }}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete product"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
