"use client";

import {
  Backpack,
  Briefcase,
  Droplet,
  Dumbbell,
  Flower2,
  Footprints,
  Glasses,
  Headphones,
  Lamp,
  Shirt,
  ShoppingBag,
  Sparkles,
  Speaker,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { CATEGORY_META } from "@/lib/categories";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  watch: Watch,
  headphones: Headphones,
  backpack: Backpack,
  footprints: Footprints,
  sparkles: Sparkles,
  shirt: Shirt,
  "shopping-bag": ShoppingBag,
  lamp: Lamp,
  "flower-2": Flower2,
  glasses: Glasses,
  dumbbell: Dumbbell,
  droplet: Droplet,
  briefcase: Briefcase,
  speaker: Speaker,
};

export function ProductVisual({
  icon,
  category,
  className,
  iconClassName,
}: {
  icon: string;
  category: string;
  className?: string;
  iconClassName?: string;
}) {
  const Icon = ICONS[icon] ?? Sparkles;
  const meta = CATEGORY_META[category] ?? CATEGORY_META.Accessories;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[var(--radius-card)]",
        className
      )}
      style={{ background: meta.bg }}
    >
      <div
        aria-hidden
        className="absolute -right-6 -top-8 h-28 w-28 rounded-full opacity-40"
        style={{ background: meta.fg, filter: "blur(2px)", opacity: 0.12 }}
      />
      <div
        aria-hidden
        className="absolute -bottom-10 -left-8 h-24 w-24 rounded-full"
        style={{ background: meta.fg, opacity: 0.08 }}
      />
      <Icon
        strokeWidth={1.4}
        className={cn("relative", iconClassName)}
        style={{ color: meta.fg }}
      />
    </div>
  );
}
