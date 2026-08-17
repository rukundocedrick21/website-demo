"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { CheckCircle2, Lock } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { currentUser, isLoading } = useCurrentUser();
  const router = useRouter();
  const cart = useQuery(api.cart.get, currentUser ? { userId: currentUser._id } : "skip");
  const createOrder = useMutation(api.orders.create);

  const [fullName, setFullName] = useState(currentUser?.fullName ?? "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState(currentUser?.location ?? "");
  const [placing, setPlacing] = useState(false);
  const [placedId, setPlacedId] = useState<string | null>(null);

  if (!isLoading && !currentUser) {
    return (
      <div className="container-shell py-20 text-center">
        <h1 className="text-2xl font-extrabold text-ink">Sign in to checkout</h1>
        <Link href="/login" className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
          Choose an account
        </Link>
      </div>
    );
  }

  if (placedId) {
    return (
      <div className="container-shell py-20 text-center">
        <CheckCircle2 size={44} className="mx-auto text-sage-500" />
        <h1 className="mt-4 text-2xl font-extrabold text-ink">Order placed!</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Thanks, {fullName.split(" ")[0]}. Your order has been received and
          is being processed.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/orders" className="rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
            View my orders
          </Link>
          <Link href="/products" className="rounded-full border border-ink/15 px-6 py-2.5 text-sm font-bold text-ink">
            Keep shopping
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = cart?.reduce((sum, item) => sum + item.product.price * item.quantity, 0) ?? 0;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 4.99;
  const total = subtotal + shipping;

  const handlePlaceOrder = async () => {
    if (!currentUser || !cart || cart.length === 0) return;
    setPlacing(true);
    const orderId = await createOrder({
      userId: currentUser._id,
      items: cart.map((item) => ({
        productId: item.product._id,
        name: item.product.name,
        image: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping,
      total,
      fullName,
      address,
      city,
    });
    setPlacing(false);
    setPlacedId(orderId);
  };

  return (
    <div className="container-shell py-10 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">Checkout</h1>

      {cart && cart.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-14 text-center">
          <p className="font-bold text-ink">Your cart is empty</p>
          <Link href="/products" className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
            Browse products
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handlePlaceOrder();
          }}
          className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]"
        >
          <div className="space-y-5 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6">
            <h2 className="font-bold text-ink">Shipping details</h2>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
                Full name
              </label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
                Street address
              </label>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="KG 7 Ave, House 12"
                className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
                City
              </label>
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Kigali"
                className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
                Card details
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm text-ink-soft">
                <Lock size={14} /> 4242 4242 4242 4242 (demo — nothing is charged)
              </div>
            </div>
          </div>

          <div className="h-fit rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6">
            <h2 className="font-bold text-ink">Order summary</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {cart?.map((item) => (
                <li key={item._id} className="flex justify-between gap-2">
                  <span className="line-clamp-1">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 font-semibold text-ink">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="my-4 h-px bg-sage-100" />
            <div className="space-y-2 text-sm">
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
              type="submit"
              disabled={placing || !cart || cart.length === 0}
              className="mt-6 w-full rounded-full bg-sage-500 py-3 text-sm font-bold text-cream transition hover:bg-sage-600 disabled:opacity-50"
            >
              {placing ? "Placing order…" : "Place order"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
