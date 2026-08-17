"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { ProductVisual } from "@/components/product-visual";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { currentUser, isLoading } = useCurrentUser();
  const router = useRouter();
  const cart = useQuery(api.cart.get, currentUser ? { userId: currentUser._id } : "skip");
  const setQuantity = useMutation(api.cart.setQuantity);
  const removeItem = useMutation(api.cart.remove);

  if (!isLoading && !currentUser) {
    return (
      <div className="container-shell py-20 text-center">
        <ShoppingBag size={36} className="mx-auto text-sage-300" />
        <h1 className="mt-4 text-2xl font-extrabold text-ink">Sign in to view your cart</h1>
        <p className="mt-2 text-sm text-ink-soft">Pick a demo buyer account to continue.</p>
        <Link href="/login" className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
          Choose an account
        </Link>
      </div>
    );
  }

  const subtotal = cart?.reduce((sum, item) => sum + item.product.price * item.quantity, 0) ?? 0;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 4.99;
  const total = subtotal + shipping;

  return (
    <div className="container-shell py-10 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">Your cart</h1>

      {cart === undefined ? (
        <p className="mt-8 text-sm text-ink-soft">Loading…</p>
      ) : cart.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-14 text-center">
          <ShoppingBag size={32} className="mx-auto text-sage-300" />
          <p className="mt-4 font-bold text-ink">Your cart is empty</p>
          <p className="mt-1 text-sm text-ink-soft">Browse the shop to find something you like.</p>
          <Link href="/products" className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <ul className="space-y-3">
            {cart.map((item) => (
              <li
                key={item._id}
                className="flex items-center gap-4 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-3"
              >
                <Link href={`/products/${item.product.slug}`} className="shrink-0">
                  <ProductVisual
                    icon={item.product.image}
                    category={item.product.category}
                    className="h-20 w-20"
                    iconClassName="h-8 w-8"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link href={`/products/${item.product.slug}`} className="line-clamp-1 font-bold text-ink hover:text-sage-600">
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-ink-soft">{item.product.category}</p>
                  <p className="mt-1 font-extrabold text-ink">{formatPrice(item.product.price)}</p>
                </div>

                <div className="flex items-center rounded-full border border-sage-100">
                  <button
                    type="button"
                    onClick={() => setQuantity({ cartItemId: item._id, quantity: item.quantity - 1 })}
                    className="grid h-9 w-9 place-items-center text-ink-soft hover:text-ink"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity({ cartItemId: item._id, quantity: item.quantity + 1 })}
                    className="grid h-9 w-9 place-items-center text-ink-soft hover:text-ink"
                    aria-label="Increase quantity"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem({ cartItemId: item._id })}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-red-50 hover:text-red-600"
                  aria-label="Remove item"
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>

          <div className="h-fit rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6">
            <h2 className="font-bold text-ink">Order summary</h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-soft">
                <span>Subtotal</span>
                <span className="font-semibold text-ink">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Shipping</span>
                <span className="font-semibold text-ink">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              <div className="my-1 h-px bg-sage-100" />
              <div className="flex justify-between text-base font-extrabold text-ink">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => router.push("/checkout")}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-sage-500 py-3 text-sm font-bold text-cream transition hover:bg-sage-600"
            >
              Checkout <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
