"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { formatPrice, cn } from "@/lib/utils";
import type { Id } from "../../../../convex/_generated/dataModel";

const STATUSES = ["processing", "shipped", "delivered"] as const;

const STATUS_STYLES: Record<string, string> = {
  processing: "bg-pastel-sand text-[#6b551f]",
  shipped: "bg-pastel-blue text-[#2c4a63]",
  delivered: "bg-sage-100 text-sage-700",
};

export default function SellerOrdersPage() {
  const orders = useQuery(api.orders.listAll);
  const updateStatus = useMutation(api.orders.updateStatus);

  return (
    <div>
      <h2 className="mb-5 font-bold text-ink">
        {orders ? `${orders.length} order${orders.length === 1 ? "" : "s"}` : "Orders"}
      </h2>

      {orders === undefined ? (
        <p className="text-sm text-ink-soft">Loading…</p>
      ) : orders.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-14 text-center">
          <p className="font-bold text-ink">No orders yet</p>
          <p className="mt-1 text-sm text-ink-soft">Orders placed by buyers will show up here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-100 pb-4">
                <div>
                  <p className="font-bold text-ink">{order.buyerName}</p>
                  <p className="text-xs text-ink-soft">
                    Order #{order._id.slice(-6)} ·{" "}
                    {new Date(order._creationTime).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-ink-soft">{order.address}, {order.city}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold capitalize", STATUS_STYLES[order.status])}>
                    {order.status}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus({
                        orderId: order._id as Id<"orders">,
                        status: e.target.value as (typeof STATUSES)[number],
                      })
                    }
                    className="rounded-full border border-sage-100 bg-cream px-3 py-1.5 text-xs font-bold text-ink outline-none"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="capitalize">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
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
