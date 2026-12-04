import { useId, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/Icon";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- IconBox */

export type IconBoxTone = "info" | "success" | "error" | "warning";
const BOX_TONE: Record<IconBoxTone, string> = {
  info: "bg-surface-info text-icon-action",
  success: "bg-surface-success text-icon-success",
  error: "bg-surface-error text-icon-error",
  warning: "bg-surface-warning text-icon-warning",
};

export interface IconBoxProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: `Icon`. */
  icon: IconName;
  /** Figma: `Tone`. */
  tone?: IconBoxTone;
}

/** 40px tinted icon container for setup steps and panels. */
export function IconBox({ icon, tone = "info", className, ...props }: IconBoxProps) {
  return (
    <span aria-hidden="true" className={cn("flex size-40 shrink-0 items-center justify-center rounded-8 p-10", BOX_TONE[tone], className)} {...props}>
      <Icon name={icon} size={20} />
    </span>
  );
}

/* ----------------------------------------------------------- ProgressRing */

export interface ProgressRingProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100. Figma steps: 0, 25, 50, 75, 100. */
  progress: number;
  /** Figma: `Show label`. Hidden labels stay available to screen readers. */
  showLabel?: boolean;
  /** Defaults to "{progress}% complete". */
  label?: string;
}

/** Setup completion ring: Surface/secondary track with Icon/action progress segment. */
export function ProgressRing({ progress, showLabel = true, label, className, ...props }: ProgressRingProps) {
  const p = Math.max(0, Math.min(100, progress));
  const text = label ?? `${Math.round(p)}% complete`;
  // 24px ring, inner radius 78% (Figma arc data) → 2.64px thick.
  const r = 10.68;
  const c = 2 * Math.PI * r;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(p)}
      aria-label={showLabel ? undefined : text}
      className={cn("flex items-center gap-8", className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" className="size-24 shrink-0 -rotate-90" aria-hidden="true">
        <circle cx="12" cy="12" r={r} fill="none" stroke="var(--surface-secondary)" strokeWidth={2.64} />
        {p > 0 && (
          <circle cx="12" cy="12" r={r} fill="none" stroke="var(--icon-action)" strokeWidth={2.64} strokeDasharray={`${(p / 100) * c} ${c}`} />
        )}
      </svg>
      {showLabel && <span className="whitespace-nowrap text-body-3-medium text-text-secondary">{text}</span>}
    </div>
  );
}

/* ------------------------------------------------------------- StepStatus */

export interface StepStatusProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: `Type=Complete`. */
  complete?: boolean;
  /** e.g. "1 of 3 complete". */
  count: string;
  /** e.g. "About 4 minutes" or "Complete". */
  detail?: string;
}

/** Right-hand progress for a setup step: count, time/status, and ring or check. */
export function StepStatus({ complete = false, count, detail, className, ...props }: StepStatusProps) {
  return (
    <div className={cn("flex items-center gap-12", className)} {...props}>
      <div className="flex flex-col items-end">
        <span className="text-body-2 text-text-secondary">{count}</span>
        {detail && <span className="text-body-3 text-text-tertiary">{detail}</span>}
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-20 shrink-0 items-center justify-center rounded-full",
          complete ? "bg-surface-success-strong text-icon-on-action" : "border-2 border-border-primary",
        )}
      >
        {complete && <Icon name="check" size={12} />}
      </span>
    </div>
  );
}

/* ------------------------------------------------------ IconLabelItem/InfoPanel */

export interface IconLabelItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: `Icon`. */
  icon: IconName;
  /** Figma: `Label`. */
  label: string;
}

/** Icon + short benefit label, used three-up inside `InfoPanel`. */
export function IconLabelItem({ icon, label, className, ...props }: IconLabelItemProps) {
  return (
    <div className={cn("flex gap-12", className)} {...props}>
      <span className="text-icon-secondary">
        <Icon name={icon} size={20} />
      </span>
      <span className="flex-1 text-body-3 text-text-primary">{label}</span>
    </div>
  );
}

export interface InfoPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: `Intro`. */
  intro: string;
  /** Usually three benefits. */
  items: { icon: IconName; label: string }[];
}

/** Explainer block inside an expanded setup step: intro sentence + three `IconLabelItem`s. */
export function InfoPanel({ intro, items, className, ...props }: InfoPanelProps) {
  return (
    <div className={cn("flex flex-col gap-12 rounded-12 bg-surface-primary p-16", className)} {...props}>
      <p className="text-body-2 text-text-primary">{intro}</p>
      <div className="flex gap-16">
        {items.map((it, i) => (
          <IconLabelItem key={i} {...it} className="flex-1" />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- SetupAccordion */

export interface SetupAccordionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Subtitle`, e.g. "32 employees". */
  subtitle?: string;
  /** The step's `IconBox`. Swap the tone per step. */
  icon: IconName;
  tone?: IconBoxTone;
  /** Figma: `Open`. Leave undefined to let the accordion manage itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Figma: `Progress=Complete`. */
  complete?: boolean;
  /** Step Status text, e.g. "1 of 3 complete". */
  count: string;
  /** Step Status detail, e.g. "About 4 minutes". */
  detail?: string;
  /** Expanded: sentence under the header. */
  description?: string;
  /** Expanded: usually an `InfoPanel`. */
  children?: ReactNode;
  /** Expanded: buttons, e.g. "Preview Check-Ins" (secondary) and "Edit Recipients" (primary). */
  actions?: ReactNode;
}

/**
 * Expandable setup step (8 grid columns, 792). Collapsed: chevron, Icon Box, title/subtitle, Step Status.
 * Expanded adds description, Info Panel and actions.
 */
export function SetupAccordion({
  title,
  subtitle,
  icon,
  tone = "info",
  open,
  defaultOpen = false,
  onOpenChange,
  complete = false,
  count,
  detail,
  description,
  children,
  actions,
  className,
  ...props
}: SetupAccordionProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const id = useId();
  const toggle = () => {
    if (open === undefined) setInner(!isOpen);
    onOpenChange?.(!isOpen);
  };
  return (
    <section className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-24", className)} {...props}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={toggle}
        className="flex w-full cursor-pointer items-center gap-16 rounded-8 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-border-focus"
      >
        <span className="text-icon-secondary">
          <Icon name={isOpen ? "chevron-up" : "chevron-down"} size={16} />
        </span>
        <IconBox icon={icon} tone={tone} />
        <span className="flex flex-1 flex-col gap-4">
          <span className="text-label-1-semibold text-text-primary">{title}</span>
          {subtitle && <span className="text-body-2 text-text-tertiary">{subtitle}</span>}
        </span>
        <StepStatus complete={complete} count={count} detail={detail} />
      </button>
      {isOpen && (
        <div id={`${id}-panel`} role="region" aria-label={title} className="flex flex-col gap-16 pl-32">
          {description && <p className="text-body-2 text-text-secondary">{description}</p>}
          {children}
          {actions && <div className="flex gap-8">{actions}</div>}
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------- SetupStatusPanel */

export interface SetupStatusPanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Panel title. Figma: "Status". */
  title?: string;
  /** Overall completion 0–100 for the ring. */
  progress: number;
  /** One row per setup step; use "—" for steps not done yet. */
  rows: { step: string; value: string }[];
  /** Figma: `Ready`. Launch stays disabled until true. */
  ready?: boolean;
  /** Figma: "Launch Check-Ins". */
  launchLabel?: string;
  onLaunch?: () => void;
}

/** Right-rail setup summary (4 grid columns, 384). Ready=No keeps Launch disabled until all steps are complete. */
export function SetupStatusPanel({
  title = "Status",
  progress,
  rows,
  ready = false,
  launchLabel = "Launch Check-Ins",
  onLaunch,
  className,
  ...props
}: SetupStatusPanelProps) {
  return (
    <section className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-16", className)} {...props}>
      <div className="flex items-center gap-12">
        <IconBox icon="rocket" tone="warning" />
        <h3 className="flex-1 text-label-1-semibold text-text-primary">{title}</h3>
        <ProgressRing progress={progress} />
      </div>
      <dl className="flex flex-col gap-16">
        {rows.map((r) => (
          <div key={r.step} className="flex gap-8">
            <dt className="flex-1 text-label-2-medium text-text-primary">{r.step}</dt>
            <dd className="text-body-3 text-text-secondary">{r.value}</dd>
          </div>
        ))}
      </dl>
      <Button className="w-full" label={launchLabel} variant="primary" size="md" disabled={!ready} onClick={onLaunch} />
    </section>
  );
}

/* -------------------------------------------------------------- OptionCard */

export interface OptionCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Description`. */
  description: string;
  /** Figma: `Icon`. */
  icon: IconName;
  /** Figma: `State=Selected`. Hover is CSS. */
  selected?: boolean;
  onSelect?: () => void;
}

/**
 * Selectable method card for "How would you like to set up your organization?"
 * (HRIS Integration, Manual Entry, CSV Upload). Use three in a row inside the 960 wizard.
 */
export function OptionCard({ title, description, icon, selected = false, onSelect, className, ...props }: OptionCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col gap-12 rounded-12 border p-16 transition-colors",
        selected
          ? "border-border-action bg-surface-action-hover-light ring-1 ring-inset ring-border-action"
          : "border-border-subtle bg-surface-page hover:border-border-action hover:bg-surface-action-hover-light",
        className,
      )}
      {...props}
    >
      <div className="flex items-center">
        <h4 className="flex-1 text-label-2-semibold text-text-primary">{title}</h4>
        <span className={cn(selected ? "text-icon-action" : "text-icon-secondary group-hover:text-icon-action")}>
          <Icon name={icon} size={16} />
        </span>
      </div>
      <p className="text-body-4 text-text-secondary">{description}</p>
      <div>
        <Button
          label={selected ? "Selected" : "Select"}
          leadingIcon={selected ? "check" : undefined}
          variant="primary"
          size="sm"
          aria-pressed={selected}
          aria-label={`${selected ? "Selected" : "Select"}: ${title}`}
          onClick={onSelect}
        />
      </div>
    </article>
  );
}

/* --------------------------------------------------- StepProgress / Wizard */

export interface StepProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Current step, starting at 1. Figma: `Step` ("2 of 4" → 2). */
  step: number;
  /** Figma always shows 4. */
  totalSteps?: number;
}

/** Top-of-modal progress line for the setup wizard. 4px track on Surface/secondary with Surface/action fill. */
export function StepProgress({ step, totalSteps = 4, className, ...props }: StepProgressProps) {
  const pct = Math.max(0, Math.min(100, (step / totalSteps) * 100));
  return (
    <div
      role="progressbar"
      aria-label={`Step ${step} of ${totalSteps}`}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-valuenow={step}
      className={cn("h-4 w-full bg-surface-secondary", className)}
      {...props}
    >
      <div className="h-full bg-surface-action transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

export interface WizardHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Subtitle`, e.g. "280 employees". */
  subtitle?: string;
  /** The `IconBox` glyph. */
  icon?: IconName;
  tone?: IconBoxTone;
  /** Figma: `Show close`. Shown when `onClose` is set. */
  onClose?: () => void;
  /** Step Progress under the header. */
  step?: number;
  totalSteps?: number;
}

/** Full-width header for setup wizards, with the step progress line along its bottom edge. */
export function WizardHeader({ title, subtitle, icon = "users", tone = "info", onClose, step, totalSteps = 4, className, ...props }: WizardHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-16 border-b border-border-subtle bg-surface-page pt-16", className)} {...props}>
      <div className="flex items-center gap-16 pr-32 pl-24">
        <IconBox icon={icon} tone={tone} />
        <div className="flex flex-1 flex-col gap-4">
          <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
          {subtitle && <p className="text-body-3 text-text-secondary">{subtitle}</p>}
        </div>
        {onClose && <IconButton icon="xmark" variant="ghost" size="md" aria-label="Close" onClick={onClose} />}
      </div>
      {step !== undefined && <StepProgress step={step} totalSteps={totalSteps} />}
    </header>
  );
}

export interface WizardFooterProps extends HTMLAttributes<HTMLElement> {
  /** Figma: `Show back`. Shown when `onBack` is set. */
  onBack?: () => void;
  onContinue?: () => void;
  /** Figma: `State=Continue disabled`. Keep it disabled until the step is valid. */
  continueDisabled?: boolean;
  backLabel?: string;
  continueLabel?: string;
}

/** Sticky footer for setup wizard steps: Back (Ghost) and Continue (Primary). */
export function WizardFooter({
  onBack,
  onContinue,
  continueDisabled = false,
  backLabel = "Back",
  continueLabel = "Continue",
  className,
  ...props
}: WizardFooterProps) {
  return (
    <footer className={cn("flex items-center justify-between border-t border-border-subtle bg-surface-page px-24 py-16", className)} {...props}>
      {onBack && <Button label={backLabel} variant="ghost" size="md" onClick={onBack} />}
      <Button className="ml-auto" label={continueLabel} variant="primary" size="md" disabled={continueDisabled} onClick={onContinue} />
    </footer>
  );
}
