import type { CSSProperties, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Tag } from "../Tag/Tag";
import { ProgressRing } from "../Onboarding/Onboarding";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/Icon";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------ SearchField */

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "size"> {
  /** Figma: `Placeholder`. */
  placeholder?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name. Defaults to the placeholder. */
  label?: string;
}

/** Search input with leading icon. Focus is CSS (Figma: `State=Focus`). */
export function SearchField({ placeholder = "Search", value, onValueChange, label, className, ...props }: SearchFieldProps) {
  return (
    <label
      className={cn(
        "flex items-center gap-8 rounded-8 border border-border-secondary bg-surface-page px-12 py-10",
        "focus-within:border-border-focus focus-within:outline-1 focus-within:outline-border-focus",
        className,
      )}
    >
      <span className="text-icon-tertiary">
        <Icon name="magnifying-glass" size={16} />
      </span>
      <input
        type="search"
        aria-label={label ?? placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        className="min-w-0 flex-1 bg-transparent text-body-3 text-text-primary outline-none placeholder:text-text-tertiary"
        {...props}
      />
    </label>
  );
}

/* ---------------------------------------------------- Recipient table rows */

// Column widths from Figma: Role 80 · User fills · Check-In Chat 200 · Team 120.
const COL_CHAT: CSSProperties = { width: "calc(var(--spacing-100) * 2)" };
const cols = ["w-80 shrink-0", "min-w-0 flex-1", "shrink-0", "w-120 shrink-0"];
const colStyle = (i: number) => (i === 2 ? COL_CHAT : undefined);
const rowClass = "flex items-center gap-16 px-8 py-12";

export interface TableHeaderRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: `Column 1–4`. Default: Role · User · Check-In Chat · Team. */
  columns?: [string, string, string, string];
}

/**
 * Recipients table header (Role · User · Check-In Chat · Team).
 * Put it and the `RecipientRow`s inside `<div role="table" aria-label="Recipients">`.
 */
export function TableHeaderRow({ columns = ["Role", "User", "Check-In Chat", "Team"], className, ...props }: TableHeaderRowProps) {
  return (
    <div role="row" className={cn(rowClass, "border-b border-border-secondary", className)} {...props}>
      {columns.map((c, i) => (
        <span key={i} role="columnheader" className={cn(cols[i], "text-label-3-semibold text-text-primary")} style={colStyle(i)}>
          {c}
        </span>
      ))}
    </div>
  );
}

export interface RecipientRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: `Name`. */
  name: string;
  /** Figma: `Title` (job title). */
  title?: string;
  /** Figma: `Team` (team size; shown as a link when `onTeamClick` is set). */
  team?: string | number;
  onTeamClick?: () => void;
  /** Check-In Chat turned on. Figma: `Enabled`. */
  enabled?: boolean;
  /** Role column icon and its spoken name. */
  roleIcon?: IconName;
  roleLabel?: string;
}

/** One recipient in the recipients table. */
export function RecipientRow({
  name,
  title,
  team,
  onTeamClick,
  enabled = false,
  roleIcon = "user",
  roleLabel = "Employee",
  className,
  ...props
}: RecipientRowProps) {
  return (
    <div role="row" className={cn(rowClass, "border-b border-border-subtle", className)} {...props}>
      <span role="cell" className={cn(cols[0], "text-icon-secondary")}>
        <Icon name={roleIcon} size={16} label={roleLabel} />
      </span>
      <span role="cell" className={cn(cols[1], "flex flex-col")}>
        <span className="text-label-3-medium text-text-primary">{name}</span>
        {title && <span className="text-body-4 text-text-tertiary">{title}</span>}
      </span>
      <span role="cell" className={cn(cols[2], "text-icon-success")} style={colStyle(2)}>
        {enabled ? <Icon name="check" size={16} label="On" /> : <span className="sr-only">Off</span>}
      </span>
      <span role="cell" className={cols[3]}>
        {team !== undefined &&
          (onTeamClick ? (
            <button type="button" onClick={onTeamClick} className="cursor-pointer text-body-3 text-text-action hover:text-text-action-hover">
              {team}
            </button>
          ) : (
            <span className="text-body-3 text-text-action">{team}</span>
          ))}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------- Pagination */

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Figma: `Meta`, e.g. "Page 1 of 10 · Show 10 per page". */
  meta?: string;
}

/** Table pagination with page buttons and summary. Shows up to three page numbers around the current one. */
export function Pagination({ page, pageCount, onPageChange, meta, className, ...props }: PaginationProps) {
  const start = Math.max(1, Math.min(page - 1, pageCount - 2));
  const pages = Array.from({ length: Math.min(3, pageCount) }, (_, i) => start + i);
  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-between", className)} {...props}>
      <div className="flex items-center gap-8">
        <IconButton icon="chevron-left" variant="ghost" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} />
        {pages.map((p) => (
          <Button
            key={p}
            label={String(p)}
            size="sm"
            variant={p === page ? "primary" : "ghost"}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
          />
        ))}
        <IconButton icon="chevron-right" variant="ghost" aria-label="Next page" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} />
      </div>
      <span className="text-body-3 text-text-secondary">{meta ?? `Page ${page} of ${pageCount}`}</span>
    </nav>
  );
}

/* -------------------------------------------------------- RecipientSummary */

export interface RecipientSummaryProps extends HTMLAttributes<HTMLElement> {
  /** Figma: `Count`, e.g. "13 Employees will receive weekly check-ins". */
  count: string;
  /** Figma: `Detail`, e.g. "24% of users". */
  detail?: string;
  /** Share of users, 0–100, for the ring. */
  progress: number;
  /** Figma: "View Recipients". */
  actionLabel?: string;
  onAction?: () => void;
}

/** Selected-recipient total with progress ring. */
export function RecipientSummary({ count, detail, progress, actionLabel = "View Recipients", onAction, className, ...props }: RecipientSummaryProps) {
  return (
    <section className={cn("flex items-center gap-16 rounded-12 bg-surface-info p-16", className)} {...props}>
      <ProgressRing progress={progress} showLabel={false} label={detail} />
      <div className="flex flex-1 flex-col gap-4">
        <span className="text-label-1-semibold text-text-primary">{count}</span>
        {detail && <span className="text-body-3 text-text-secondary">{detail}</span>}
      </div>
      {onAction && <Button label={actionLabel} variant="ghost" size="md" onClick={onAction} />}
    </section>
  );
}

/* -------------------------------------------------------------- SettingRow */

export interface SettingRowProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Body`. */
  body?: string;
  /** Select-style control on the right, e.g. a secondary sm `Button` with a chevron-down trailing icon. */
  action?: ReactNode;
}

/** Setting with description and a select-style action. */
export function SettingRow({ title, body, action, className, ...props }: SettingRowProps) {
  return (
    <div className={cn("flex items-center justify-between gap-24", className)} {...props}>
      <div className="flex flex-1 flex-col gap-4">
        <h3 className="text-heading-3-semibold text-text-primary">{title}</h3>
        {body && <p className="text-body-3 text-text-secondary">{body}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------------------------------------------------------- SelectionPanel */

export interface SelectionPanelProps extends HTMLAttributes<HTMLElement> {
  /** Figma: `Heading`, e.g. "Managers". */
  heading: string;
  /** Figma: Tag labels (`Show tag 3/4`), e.g. "Jim Halpert · 4". */
  tags: string[];
}

/** Group of selected items shown as tags. */
export function SelectionPanel({ heading, tags, className, ...props }: SelectionPanelProps) {
  return (
    <section className={cn("flex flex-col gap-12 rounded-12 bg-surface-secondary p-16", className)} {...props}>
      <h4 className="text-label-2-semibold text-text-primary">{heading}</h4>
      <ul className="flex flex-wrap gap-8">
        {tags.map((t, i) => (
          <li key={i}>
            <Tag label={t} tone="neutral" />
          </li>
        ))}
      </ul>
    </section>
  );
}
