import { Headset, RefreshCcw, ShieldCheck, Truck } from "lucide-react";

const FEATURES = [
  { icon: Truck, title: "Free shipping", detail: "On orders over $50" },
  { icon: ShieldCheck, title: "Secure payment", detail: "100% protected checkout" },
  { icon: RefreshCcw, title: "Easy returns", detail: "30-day return policy" },
  { icon: Headset, title: "24/7 support", detail: "Dedicated help, always" },
];

export function FeatureBar() {
  return (
    <section className="container-shell -mt-2 md:mt-0">
      <div className="grid grid-cols-2 gap-3 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-4 shadow-sm shadow-sage-900/5 sm:grid-cols-4 md:p-6">
        {FEATURES.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage-50 text-sage-600">
              <Icon size={19} strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink">{title}</p>
              <p className="truncate text-xs text-ink-soft">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
