import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/Icon";
import { cn } from "@/lib/utils";

export const iconButtonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-8 transition-colors",
    "disabled:cursor-not-allowed",
    "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-border-focus",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-surface-action text-icon-on-action enabled:hover:bg-surface-action-hover",
          "disabled:bg-surface-disabled disabled:text-icon-disabled",
        ],
        secondary: [
          "border border-border-secondary bg-surface-page text-icon-secondary",
          "enabled:hover:border-border-action enabled:hover:bg-surface-action-hover-light enabled:hover:text-icon-action",
          "disabled:border-border-disabled disabled:text-icon-disabled",
        ],
        ghost: [
          "bg-transparent text-icon-secondary",
          "enabled:hover:bg-surface-action-hover-light enabled:hover:text-icon-action",
          "disabled:text-icon-disabled",
        ],
      },
      // sm = 32px circle with a 16px glyph, md = 36px with a 20px glyph (Figma description).
      size: { sm: "", md: "" },
    },
    defaultVariants: { variant: "primary", size: "sm" },
  },
);

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Font Awesome 6 Solid name. Figma: `Icon` (Glyph). */
  icon: IconName;
  /** Required: what the button does, for screen readers (e.g. "Send message"). */
  "aria-label": string;
  /** Figma: `Variant`. */
  variant?: "primary" | "secondary" | "ghost";
  /** Figma: `Size`. */
  size?: "sm" | "md";
}

/**
 * Circular icon-only action (e.g. chat Send, collapse nav). sm = 32px (16 glyph),
 * md = 36px (20 glyph). Always give it an accessible name with `aria-label`.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, variant, size = "sm", className, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      <Icon name={icon} size={size === "md" ? 20 : 16} />
    </button>
  );
});
