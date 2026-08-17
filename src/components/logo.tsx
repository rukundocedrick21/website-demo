import { cn } from "@/lib/utils";

export function Logo({ className, markOnly }: { className?: string; markOnly?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <circle cx="15" cy="15" r="15" fill="var(--color-sage-500)" />
        <path
          d="M15 22c-4.5 0-7.5-3.2-7.5-7.6C7.5 10 11 7 15.6 7c.5 4.6-1 8-3.8 10.4 2.6-.6 4.9-2.2 6.4-4.6.6 5.4-1.2 9.2-3.2 9.2Z"
          fill="var(--color-cream)"
        />
      </svg>
      {!markOnly && (
        <span className="font-extrabold text-lg tracking-tight text-ink">
          Sage<span className="text-sage-500">Market</span>
        </span>
      )}
    </span>
  );
}
