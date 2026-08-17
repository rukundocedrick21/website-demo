import Link from "next/link";
import { AtSign, Globe, Send } from "lucide-react";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Quick links",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/products" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Customer service",
    links: [
      { label: "My orders", href: "/orders" },
      { label: "Sign in", href: "/login" },
      { label: "Seller dashboard", href: "/seller" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-sage-100 bg-sage-900 text-cream">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo className="[&_span]:text-cream" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            A one-stop shop for everyday goods — sourced thoughtfully, priced
            fairly, delivered quickly.
          </p>
          <div className="mt-5 flex gap-3">
            {[AtSign, Send, Globe].map((Icon, i) => (
              <span
                key={i}
                className="grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream/80 transition hover:bg-sage-500 hover:text-cream"
              >
                <Icon size={15} />
              </span>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-bold text-cream">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-sm font-bold text-cream">Stay in the loop</p>
          <p className="mt-4 text-sm text-cream/60">
            New arrivals and sales, once or twice a month. No spam.
          </p>
          <form className="mt-4 flex overflow-hidden rounded-full border border-cream/15 bg-cream/5">
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full min-w-0 bg-transparent px-4 py-2.5 text-sm text-cream outline-none placeholder:text-cream/40"
            />
            <button
              type="submit"
              className="shrink-0 bg-sage-500 px-4 text-sm font-bold text-cream transition hover:bg-sage-400"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-shell flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Sage Market. A demo project — nothing here ships for real.</p>
          <p>Built with Next.js, Convex &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
