import { Quote } from "lucide-react";
import { StarRating } from "./star-rating";

const TESTIMONIALS = [
  {
    quote:
      "Ordering was simple and the package showed up faster than I expected. This is my go-to shop now.",
    name: "Aline M.",
    color: "#a3752c",
  },
  {
    quote:
      "Good quality at fair prices, and the support team actually replies quickly when I have a question.",
    name: "Diane I.",
    color: "#8a5fa3",
  },
  {
    quote:
      "Very happy with every purchase so far. Easy to recommend to friends and family.",
    name: "Eric B.",
    color: "#3d7ea6",
  },
];

export function Testimonials() {
  return (
    <section className="container-shell py-14 md:py-20">
      <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        What our customers say
      </h2>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6"
          >
            <Quote size={20} className="text-sage-300" />
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {t.quote}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-cream"
                style={{ background: t.color }}
              >
                {t.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{t.name}</p>
                <StarRating rating={5} size={12} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
