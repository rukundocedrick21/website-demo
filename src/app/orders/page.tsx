"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { Package } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice, cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  processing: "bg-pastel-sand text-[#6b551f]",
  shipped: "bg-pastel-blue text-[#2c4a63]",
  delivered: "bg-sage-100 text-sage-700",
};

export default function OrdersPage() {
  const { currentUser, isLoading } = useCurrentUser();
  const orders = useQuery(api.orders.listByUser, currentUser ? { userId: currentUser._id } : "skip");

  if (!isLoading && !currentUser) {
    return (
      <div className="container-shell py-20 text-center">
        <h1 className="text-2xl font-extrabold text-ink">Sign in to see your orders</h1>
        <Link href="/login" className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
          Choose an account
        </Link>
      </div>
    );
  }

  return (
    <div className="container-shell py-10 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">My orders</h1>

      {orders === undefined ? (
        <p className="mt-8 text-sm text-ink-soft">Loading…</p>
      ) : orders.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-14 text-center">
          <Package size={32} className="mx-auto text-sage-300" />
          <p className="mt-4 font-bold text-ink">No orders yet</p>
          <p className="mt-1 text-sm text-ink-soft">Once you check out, your orders will show up here.</p>
          <Link href="/products" className="mt-6 inline-block rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                    Order #{order._id.slice(-6)}
                  </p>
                  <p className="text-xs text-ink-soft">
                    {new Date(order._creationTime).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-bold capitalize",
                    STATUS_STYLES[order.status]
                  )}
                >
                  {order.status}
                </span>
              </div>

              <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                {order.items.map((item, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="font-semibold text-ink">{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex justify-between border-t border-sage-100 pt-4 text-sm font-extrabold text-ink">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
