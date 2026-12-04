import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/Icon";
import { cn } from "@/lib/utils";

/* Every value below is a Check-Ins token, copied from the Figma variants (node 26:407).
   Hover / pressed / focus are CSS states, not props. `enabled:` keeps them off disabled buttons. */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none",
    "transition-colors disabled:cursor-not-allowed",
    "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-border-focus",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-surface-action text-text-on-action",
          "enabled:hover:bg-surface-action-hover enabled:active:bg-surface-info-strong-hover",
          "disabled:bg-surface-disabled disabled:text-text-disabled",
        ],
        secondary: [
          "border border-border-secondary bg-surface-page text-text-action",
          "enabled:hover:border-border-action enabled:hover:bg-surface-action-hover-light enabled:hover:text-text-action-hover",
          "enabled:active:border-border-action-hover enabled:active:bg-surface-info-hover enabled:active:text-text-action-hover",
          "disabled:border-border-disabled disabled:text-text-disabled",
        ],
        ghost: [
          "bg-transparent text-text-action",
          "enabled:hover:bg-surface-action-hover-light enabled:hover:text-text-action-hover",
          "enabled:active:bg-surface-info-hover enabled:active:text-text-action-hover",
          "disabled:text-text-disabled",
        ],
      },
      size: {
        sm: "gap-4 px-12 py-8 text-label-3-semibold",
        md: "gap-8 px-16 py-12 text-label-2-semibold",
      },
      shape: {
        rounded: "rounded-12",
        pill: "rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "sm", shape: "rounded" },
  },
);

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Button text. Figma: `Label`. */
  label: string;
  /** Primary = main CTA, Secondary = outlined alternative, Ghost = low emphasis. Figma: `Variant`. */
  variant?: "primary" | "secondary" | "ghost";
  /** Figma: `Size`. */
  size?: "sm" | "md";
  /** Rounded (radius-12) for app chrome, Pill (radius-full) for chat. Figma: `Shape`. */
  shape?: "rounded" | "pill";
  /** Icon before the label. Figma: `Show leading icon` + `Leading icon` (Glyph). */
  leadingIcon?: IconName;
  /** Icon after the label. Figma: `Show trailing icon` + `Trailing icon` (Glyph). */
  trailingIcon?: IconName;
}

/**
 * Primary action control. Variant: Primary (main CTA), Secondary (outlined, alternative actions
 * such as Edit / Keep private), Ghost (low emphasis). Shape: Rounded (radius-12, app chrome) or
 * Pill (radius-full, chat). Toggle leading/trailing icons.
 *
 * For a link that looks like a button, put `buttonVariants({ variant, size, shape })` on the `<a>`.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    label,
    variant,
    size,
    shape,
    leadingIcon,
    trailingIcon,
    className,
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...props}
    >
      {leadingIcon && <Icon name={leadingIcon} size={16} />}
      {label}
      {trailingIcon && <Icon name={trailingIcon} size={16} />}
    </button>
  );
});
