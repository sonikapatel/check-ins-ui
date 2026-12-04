import type { HTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const tagVariants = cva(
  "inline-flex items-center gap-4 rounded-4 px-8 py-4 text-label-2-semibold text-text-primary whitespace-nowrap",
  {
    variants: {
      tone: {
        info: "bg-surface-info-hover",
        warning: "bg-surface-warning-hover",
        success: "bg-surface-success-hover",
        neutral: "bg-surface-neutral-hover",
        error: "bg-surface-error-hover",
      },
    },
    defaultVariants: { tone: "info" },
  },
);

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Figma: `Label`. */
  label: string;
  /** Color meaning. Figma: `Tone`. */
  tone?: "info" | "warning" | "success" | "neutral" | "error";
}

/** Squared count/owner tag (e.g. "23 check-ins", "S/O Aiyu Chen"). */
export function Tag({ label, tone, className, ...props }: TagProps) {
  return (
    <span className={cn(tagVariants({ tone }), className)} {...props}>
      {label}
    </span>
  );
}
