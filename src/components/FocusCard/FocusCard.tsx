import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { PageDots } from "../PageDots/PageDots";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/Icon";
import { cn } from "@/lib/utils";

/** Shared shell: 40px icon circle + title row, then content. */
function CardShell({
  icon,
  title,
  menu,
  children,
  className,
  ...props
}: Omit<HTMLAttributes<HTMLElement>, "title"> & { icon: IconName; title: string; menu?: ReactNode }) {
  return (
    <section
      className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-24", className)}
      {...props}
    >
      <div className="flex items-center gap-12">
        <div className="flex size-40 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-icon-action">
          <Icon name={icon} size={20} />
        </div>
        <h3 className="flex-1 text-heading-3-semibold text-text-primary">{title}</h3>
        {menu}
      </div>
      {children}
    </section>
  );
}

export interface FocusCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Body`. */
  body: string;
  /** Shows the primary CTA. Figma: `Show action`. */
  showAction?: boolean;
  /** CTA text. Figma default: "Check in with Bo". */
  actionLabel?: string;
  onAction?: () => void;
  /** Shows the ghost "more" button. Figma: `Show menu`. */
  showMenu?: boolean;
  onMenu?: () => void;
}

/** Weekly focus with a call to action. Sits beside `MantraCard` (8 + 4 columns). */
export function FocusCard({
  title,
  body,
  showAction = true,
  actionLabel = "Check in with Bo",
  onAction,
  showMenu = false,
  onMenu,
  ...props
}: FocusCardProps) {
  return (
    <CardShell
      icon="snowflake"
      title={title}
      menu={showMenu && <IconButton icon="ellipsis" variant="ghost" size="md" aria-label="More options" onClick={onMenu} />}
      {...props}
    >
      <p className="text-body-1 text-text-primary">{body}</p>
      {showAction && (
        <div>
          <Button label={actionLabel} variant="primary" size="md" onClick={onAction} />
        </div>
      )}
    </CardShell>
  );
}

export interface MantraCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Mantra`. */
  mantra: string;
  /** Shows the carousel dots. Figma: `Show pager`. */
  showPager?: boolean;
  /** Current mantra, starting at 1. */
  page?: number;
  /** Number of mantras. */
  pageCount?: number;
  onPageChange?: (page: number) => void;
}

/** The weekly mantra, beside `FocusCard`. Optional pager when there are several. */
export function MantraCard({
  title,
  mantra,
  showPager = true,
  page = 1,
  pageCount = 3,
  onPageChange,
  ...props
}: MantraCardProps) {
  return (
    <CardShell icon="quote-left" title={title} {...props}>
      <p className="flex-1 text-body-1 text-text-primary">{mantra}</p>
      {showPager && <PageDots className="self-center" active={page} count={pageCount} onSelect={onPageChange} />}
    </CardShell>
  );
}
