"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LayoutDashboard, Package, PlusCircle, ShoppingBag } from "lucide-react";
import { useCurrentUser } from "@/context/user-context";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/seller", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/seller/products", label: "My products", icon: Package, exact: false },
  { href: "/seller/products/new", label: "Add product", icon: PlusCircle, exact: true },
  { href: "/seller/orders", label: "Orders", icon: ShoppingBag, exact: true },
];

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, isLoading } = useCurrentUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && (!currentUser || currentUser.role !== "seller")) {
      router.replace("/login");
    }
  }, [isLoading, currentUser, router]);

  if (isLoading || !currentUser || currentUser.role !== "seller") {
    return <div className="container-shell py-20 text-center text-sm text-ink-soft">Loading seller dashboard…</div>;
  }

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wide text-sage-500">Seller dashboard</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">
          Welcome back, {currentUser.fullName.split(" ")[0]}
        </h1>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="flex gap-2 overflow-x-auto lg:w-56 lg:shrink-0 lg:flex-col lg:overflow-visible">
          {NAV.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
                  active ? "bg-sage-500 text-cream" : "text-ink-soft hover:bg-sage-50 hover:text-ink"
                )}
              >
                <item.icon size={16} /> {item.label}
              </Link>
            );
          })}
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
