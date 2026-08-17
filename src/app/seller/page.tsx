"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { AlertTriangle, DollarSign, Package, ShoppingBag } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { useCurrentUser } from "@/context/user-context";
import { formatPrice, cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  processing: "bg-pastel-sand text-[#6b551f]",
  shipped: "bg-pastel-blue text-[#2c4a63]",
  delivered: "bg-sage-100 text-sage-700",
};

export default function SellerOverviewPage() {
  const { currentUser } = useCurrentUser();
  const products = useQuery(
    api.products.listBySeller,
    currentUser ? { sellerId: currentUser._id } : "skip"
  );
  const orders = useQuery(api.orders.listAll);

  const totalRevenue = orders?.reduce((sum, o) => sum + o.total, 0) ?? 0;
  const lowStock = products?.filter((p) => p.stock <= 5) ?? [];

  const stats = [
    { label: "Products", value: products?.length ?? "…", icon: Package },
    { label: "Orders", value: orders?.length ?? "…", icon: ShoppingBag },
    {
      label: "Revenue",
      value: orders ? formatPrice(totalRevenue) : "…",
      icon: DollarSign,
    },
    { label: "Low stock", value: lowStock.length, icon: AlertTriangle },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-4">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sage-50 text-sage-600">
              <s.icon size={16} />
            </span>
            <p className="mt-3 text-2xl font-extrabold text-ink">{s.value}</p>
            <p className="text-xs font-semibold text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold text-ink">Recent orders</h2>
          <Link href="/seller/orders" className="text-sm font-bold text-sage-600 hover:text-sage-700">
            View all
          </Link>
        </div>

        {orders === undefined ? (
          <p className="text-sm text-ink-soft">Loading…</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-ink-soft">No orders placed yet.</p>
        ) : (
          <ul className="divide-y divide-sage-100">
            {orders.slice(0, 5).map((order) => (
              <li key={order._id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink">{order.buyerName}</p>
                  <p className="text-xs text-ink-soft">
                    {order.items.length} item{order.items.length === 1 ? "" : "s"} ·{" "}
                    {new Date(order._creationTime).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm font-extrabold text-ink">{formatPrice(order.total)}</span>
                  <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold capitalize", STATUS_STYLES[order.status])}>
                    {order.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {lowStock.length > 0 && (
        <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-ink">
            <AlertTriangle size={16} className="text-sage-600" /> Running low
          </h2>
          <ul className="space-y-2">
            {lowStock.map((p) => (
              <li key={p._id} className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">{p.name}</span>
                <span className="font-bold text-ink">{p.stock} left</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
