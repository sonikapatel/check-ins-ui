import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Modal scrim (Surface/inverse at 50%). Covers the screen behind a modal.
 * Decorative: put the dialog role and focus handling on the modal itself.
 */
export function Overlay({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("fixed inset-0 bg-surface-inverse/50", className)} {...props} />;
}
