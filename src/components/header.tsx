"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { LayoutDashboard, LogOut, Menu, Package, Search, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";
import { api } from "../../convex/_generated/api";
import { Logo } from "./logo";
import { useCurrentUser } from "@/context/user-context";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/products?category=Electronics", label: "Electronics" },
  { href: "/products?category=Fashion", label: "Fashion" },
];

export function Header() {
  const { currentUser, logout } = useCurrentUser();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState("");

  const cart = useQuery(
    api.cart.get,
    currentUser ? { userId: currentUser._id } : "skip"
  );
  const cartCount = cart?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/products${query ? `?search=${encodeURIComponent(query)}` : ""}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sage-100 bg-cream/90 backdrop-blur">
      <div className="container-shell flex h-16 items-center gap-4 md:gap-8">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-ink-soft transition hover:text-sage-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form
          onSubmit={submitSearch}
          className="hidden md:flex flex-1 max-w-md items-center gap-2 rounded-full border border-sage-100 bg-paper px-4 py-2"
        >
          <Search size={16} className="text-ink-soft shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-soft/60"
          />
        </form>

        <div className="ml-auto flex items-center gap-2 md:gap-3">
          <Link
            href="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-sage-50"
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingCart size={19} className="text-ink" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-sage-500 text-[10px] font-bold text-cream">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-sage-100 bg-paper py-1.5 pl-1.5 pr-3 transition hover:border-sage-200"
            >
              {currentUser ? (
                <span
                  className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold text-cream"
                  style={{ background: currentUser.avatarColor }}
                >
                  {currentUser.fullName.charAt(0)}
                </span>
              ) : (
                <span className="grid h-7 w-7 place-items-center rounded-full bg-sage-100 text-sage-600">
                  <User size={14} />
                </span>
              )}
              <span className="text-sm font-semibold text-ink">
                {currentUser ? currentUser.fullName.split(" ")[0] : "Sign in"}
              </span>
            </button>

            {accountOpen && (
              <>
                <button
                  aria-hidden
                  tabIndex={-1}
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setAccountOpen(false)}
                />
                <div className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-sage-100 bg-paper p-2 shadow-xl shadow-sage-900/10">
                  {currentUser ? (
                    <>
                      <div className="px-3 py-2">
                        <p className="text-sm font-bold text-ink">{currentUser.fullName}</p>
                        <p className="text-xs text-ink-soft">{currentUser.email}</p>
                      </div>
                      <div className="my-1 h-px bg-sage-100" />
                      {currentUser.role === "buyer" ? (
                        <Link
                          href="/orders"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-sage-50 hover:text-ink"
                        >
                          <Package size={15} /> My orders
                        </Link>
                      ) : (
                        <Link
                          href="/seller"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-sage-50 hover:text-ink"
                        >
                          <LayoutDashboard size={15} /> Seller dashboard
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setAccountOpen(false);
                          router.push("/");
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-sage-50 hover:text-ink"
                      >
                        <LogOut size={15} /> Switch account
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-sage-50 hover:text-ink"
                    >
                      <User size={15} /> Sign in
                    </Link>
                  )}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-sage-50 lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-sage-100 bg-cream lg:hidden">
          <div className="container-shell py-4 flex flex-col gap-3">
            <form onSubmit={submitSearch} className="flex items-center gap-2 rounded-full border border-sage-100 bg-paper px-4 py-2">
              <Search size={16} className="text-ink-soft shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full bg-transparent text-sm outline-none"
              />
            </form>
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-ink-soft"
              >
                {item.label}
              </Link>
            ))}
            <div className="my-1 h-px bg-sage-100" />
            {currentUser ? (
              <>
                <Link
                  href={currentUser.role === "seller" ? "/seller" : "/orders"}
                  onClick={() => setMenuOpen(false)}
                  className={cn("text-sm font-semibold text-ink-soft")}
                >
                  {currentUser.role === "seller" ? "Seller dashboard" : "My orders"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                    router.push("/");
                  }}
                  className="text-left text-sm font-semibold text-ink-soft"
                >
                  Switch account
                </button>
              </>
            ) : (
              <Link href="/login" onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-ink-soft">
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
