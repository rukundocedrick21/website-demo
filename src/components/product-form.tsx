"use client";

import { useState } from "react";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/categories";
import { ProductVisual } from "./product-visual";

const ICON_OPTIONS = [
  "watch",
  "headphones",
  "backpack",
  "footprints",
  "sparkles",
  "shirt",
  "shopping-bag",
  "lamp",
  "flower-2",
  "glasses",
  "dumbbell",
  "droplet",
  "briefcase",
  "speaker",
];

export type ProductFormValues = {
  name: string;
  category: string;
  description: string;
  price: string;
  compareAtPrice: string;
  image: string;
  stock: string;
  featured: boolean;
};

export function ProductForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial: ProductFormValues;
  submitLabel: string;
  onSubmit: (values: ProductFormValues) => Promise<void>;
}) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);

  const update = <K extends keyof ProductFormValues>(key: K, val: ProductFormValues[K]) =>
    setValues((v) => ({ ...v, [key]: val }));

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setSaving(true);
        await onSubmit(values);
        setSaving(false);
      }}
      className="grid gap-8 lg:grid-cols-[1fr_16rem]"
    >
      <div className="space-y-5 rounded-[var(--radius-card)] border border-sage-100 bg-paper p-6">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
            Product name
          </label>
          <input
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
              Category
            </label>
            <select
              value={values.category}
              onChange={(e) => update("category", e.target.value)}
              className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
            >
              {CATEGORY_ORDER.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
              Stock
            </label>
            <input
              required
              type="number"
              min={0}
              value={values.stock}
              onChange={(e) => update("stock", e.target.value)}
              className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
              Price ($)
            </label>
            <input
              required
              type="number"
              min={0}
              step="0.01"
              value={values.price}
              onChange={(e) => update("price", e.target.value)}
              className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
              Compare-at price ($, optional)
            </label>
            <input
              type="number"
              min={0}
              step="0.01"
              value={values.compareAtPrice}
              onChange={(e) => update("compareAtPrice", e.target.value)}
              placeholder="Leave blank if not discounted"
              className="w-full rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
            Description
          </label>
          <textarea
            required
            rows={4}
            value={values.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full resize-none rounded-xl border border-sage-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-sage-400"
          />
        </div>

        <label className="flex items-center gap-2.5 text-sm font-semibold text-ink">
          <input
            type="checkbox"
            checked={values.featured}
            onChange={(e) => update("featured", e.target.checked)}
            className="h-4 w-4 rounded border-sage-200 accent-[var(--color-sage-500)]"
          />
          Feature on homepage best sellers
        </label>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-sage-500 px-6 py-2.5 text-sm font-bold text-cream transition hover:bg-sage-600 disabled:opacity-50"
        >
          {saving ? "Saving…" : submitLabel}
        </button>
      </div>

      <div className="space-y-4">
        <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-soft">Preview</p>
          <ProductVisual
            icon={values.image}
            category={values.category}
            className="aspect-square w-full"
            iconClassName="h-14 w-14"
          />
        </div>

        <div className="rounded-[var(--radius-card)] border border-sage-100 bg-paper p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-soft">Icon</p>
          <div className="grid grid-cols-5 gap-2">
            {ICON_OPTIONS.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => update("image", icon)}
                aria-label={icon}
                className={`rounded-xl p-1 ring-2 transition ${
                  values.image === icon ? "ring-sage-500" : "ring-transparent"
                }`}
              >
                <ProductVisual
                  icon={icon}
                  category={values.category}
                  className="aspect-square"
                  iconClassName="h-5 w-5"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
}

export const EMPTY_PRODUCT: ProductFormValues = {
  name: "",
  category: CATEGORY_ORDER[0],
  description: "",
  price: "",
  compareAtPrice: "",
  image: "sparkles",
  stock: "10",
  featured: false,
};

export function categoryColor(category: string) {
  return CATEGORY_META[category]?.fg ?? "#5f7245";
}
