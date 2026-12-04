import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface PageDotsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Current step, starting at 1. Figma: `Active`. */
  active: number;
  /** Number of dots. Figma always shows 3. */
  count?: number;
  /** Makes each dot a button that jumps to its step. */
  onSelect?: (step: number) => void;
}

/** Carousel position indicator (3 steps). */
export function PageDots({ active, count = 3, onSelect, className, ...props }: PageDotsProps) {
  const steps = Array.from({ length: count }, (_, i) => i + 1);
  const dot = (step: number) => cn("block size-8 rounded-full", step === active ? "bg-icon-action" : "bg-border-secondary");
  return (
    <div
      role={onSelect ? "group" : "img"}
      aria-label={`Step ${active} of ${count}`}
      className={cn("flex items-center gap-8", className)}
      {...props}
    >
      {steps.map((step) =>
        onSelect ? (
          <button
            key={step}
            type="button"
            aria-label={`Go to step ${step}`}
            aria-current={step === active ? "step" : undefined}
            onClick={() => onSelect(step)}
            className={cn(dot(step), "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus")}
          />
        ) : (
          <span key={step} className={dot(step)} />
        ),
      )}
    </div>
  );
}
