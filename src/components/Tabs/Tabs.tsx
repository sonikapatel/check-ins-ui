import { forwardRef } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma: `Label`. */
  label: string;
  /** The selected tab. Figma: `State=Active`. */
  active?: boolean;
}

/** Tab look, shared with ScoreScale. Active = raised surface + Elevation/1. */
export function tabClasses(active: boolean) {
  return cn(
    "inline-flex cursor-pointer items-center rounded-4 px-16 py-8 text-body-2 text-text-secondary transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-border-focus",
    active ? "bg-surface-raised text-body-2-medium text-text-primary shadow-1" : "hover:bg-surface-secondary",
  );
}

/** Single segment of a TabBar. Active = raised surface + Elevation/1. */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { label, active = false, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      className={cn(tabClasses(active), className)}
      {...props}
    >
      {label}
    </button>
  );
});

export interface TabBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the group of tabs, e.g. "Dashboard views". */
  "aria-label": string;
}

/**
 * Segmented tab bar (Surface/primary track). Put `Tab` children inside and mark one `active`.
 * Arrow keys move between tabs; Enter/Space selects.
 */
export function TabBar({ className, children, onKeyDown, ...props }: TabBarProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'));
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next]?.focus();
    e.preventDefault();
  };
  return (
    <div
      role="tablist"
      className={cn("inline-flex gap-8 rounded-8 bg-surface-primary p-8", className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </div>
  );
}
