import type { HTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva("inline-flex items-center gap-4 rounded-full py-4 whitespace-nowrap", {
  variants: {
    tone: {
      info: "bg-surface-info text-text-info",
      neutral: "bg-surface-neutral text-text-neutral",
      success: "bg-surface-success text-text-success",
      warning: "bg-surface-warning text-text-warning",
      error: "bg-surface-error text-text-error",
    },
    size: { sm: "px-8 text-label-3-semibold", md: "px-12 text-label-2-semibold" },
  },
  defaultVariants: { tone: "info", size: "sm" },
});

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Figma: `Label`. */
  label: string;
  /** Color meaning. Figma: `Tone`. */
  tone?: "info" | "neutral" | "success" | "warning" | "error";
  /** Figma: `Size`. */
  size?: "sm" | "md";
}

/**
 * Pill status label for context such as "Shared with Sam", "Review before sending", "Private".
 * Tone maps to Check-Ins semantic surfaces.
 */
export function Badge({ label, tone, size, className, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, size }), className)} {...props}>
      {label}
    </span>
  );
}
