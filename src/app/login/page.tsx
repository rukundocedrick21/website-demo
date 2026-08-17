"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { LayoutDashboard, ShoppingBag, Sprout } from "lucide-react";
import { useState } from "react";
import { api } from "../../../convex/_generated/api";
import { useCurrentUser } from "@/context/user-context";
import { Logo } from "@/components/logo";
import type { Id } from "../../../convex/_generated/dataModel";

export default function LoginPage() {
  const { users, login, isLoading } = useCurrentUser();
  const seedDatabase = useMutation(api.seed.seedDatabase);
  const [seeding, setSeeding] = useState(false);
  const router = useRouter();

  const handleSeed = async () => {
    setSeeding(true);
    await seedDatabase({});
    setSeeding(false);
  };

  const buyers = users?.filter((u) => u.role === "buyer") ?? [];
  const sellers = users?.filter((u) => u.role === "seller") ?? [];

  const handlePick = (id: Id<"users">, role: "buyer" | "seller") => {
    login(id);
    router.push(role === "seller" ? "/seller" : "/");
  };

  return (
    <section className="container-shell flex flex-col items-center py-16 md:py-24">
      <Link href="/">
        <Logo className="mb-8" />
      </Link>

      <div className="w-full max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">
          Choose a demo account
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
          Sage Market is a portfolio project — there&apos;s no password to
          remember. Pick one of the five seeded accounts below to try the
          buyer or seller experience.
        </p>
      </div>

      {isLoading ? (
        <p className="mt-12 text-sm text-ink-soft">Loading accounts…</p>
      ) : users && users.length === 0 ? (
        <div className="mt-12 max-w-md rounded-2xl border border-sage-100 bg-paper p-6 text-center">
          <Sprout size={26} className="mx-auto text-sage-500" />
          <p className="mt-3 text-sm font-bold text-ink">No data yet</p>
          <p className="mt-1 text-sm text-ink-soft">
            This is a fresh Convex database. Seed it once to create the 5
            demo users and the product catalog.
          </p>
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="mt-5 rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream transition hover:bg-sage-600 disabled:opacity-50"
          >
            {seeding ? "Seeding…" : "Seed demo data"}
          </button>
        </div>
      ) : (
        <div className="mt-12 w-full max-w-2xl space-y-8">
          {sellers.length > 0 && (
            <div>
              <p className="mb-3 flex items-center gap-2 text-left text-xs font-bold uppercase tracking-wide text-ink-soft">
                <LayoutDashboard size={13} /> Seller account
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {sellers.map((user) => (
                  <button
                    key={user._id}
                    onClick={() => handlePick(user._id, "seller")}
                    className="flex items-center gap-3 rounded-2xl border border-sage-100 bg-paper p-4 text-left transition hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-lg hover:shadow-sage-900/5"
                  >
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold text-cream"
                      style={{ background: user.avatarColor }}
                    >
                      {user.fullName.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-ink">{user.fullName}</p>
                      <p className="truncate text-xs text-ink-soft">{user.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {buyers.length > 0 && (
            <div>
              <p className="mb-3 flex items-center gap-2 text-left text-xs font-bold uppercase tracking-wide text-ink-soft">
                <ShoppingBag size={13} /> Buyer accounts
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {buyers.map((user) => (
                  <button
                    key={user._id}
                    onClick={() => handlePick(user._id, "buyer")}
                    className="flex items-center gap-3 rounded-2xl border border-sage-100 bg-paper p-4 text-left transition hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-lg hover:shadow-sage-900/5"
                  >
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold text-cream"
                      style={{ background: user.avatarColor }}
                    >
                      {user.fullName.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-ink">{user.fullName}</p>
                      <p className="truncate text-xs text-ink-soft">{user.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
