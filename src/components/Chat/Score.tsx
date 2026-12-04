import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { Button } from "../Button/Button";
import { MetricTile } from "../MetricTile/MetricTile";
import type { MetricTileProps } from "../MetricTile/MetricTile";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import { StatusLabel } from "../StatusLabel/StatusLabel";
import { tabClasses } from "../Tabs/Tabs";
import { cn } from "@/lib/utils";

export type Score = 1 | 2 | 3 | 4 | 5;

export interface ScoreScaleProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** e.g. "Mood". Figma: `Label`. */
  label: string;
  /** e.g. "Bo suggested 4 · unchanged". Figma: `Show hint` + `Hint`. */
  hint?: string;
  /** The chosen score. Figma: `Selected`. */
  selected: Score;
  onChange?: (score: Score) => void;
}

/** Lets someone adjust a 1–5 check-in score Bo suggested. One per score inside ScoreAdjustCard. */
export function ScoreScale({ label, hint, selected, onChange, className, ...props }: ScoreScaleProps) {
  const id = `score-${label.replace(/\s+/g, "-").toLowerCase()}`;
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = Math.min(5, Math.max(1, selected + step)) as Score;
    onChange?.(next);
    (e.currentTarget.querySelector(`[data-score="${next}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div className={cn("flex flex-col gap-8", className)} {...props}>
      <span id={id} className="text-label-2-medium text-text-primary">{label}</span>
      <div role="radiogroup" aria-labelledby={id} onKeyDown={onKey} className="flex gap-8 rounded-8 bg-surface-primary p-8">
        {([1, 2, 3, 4, 5] as const).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === selected}
            tabIndex={n === selected ? 0 : -1}
            data-score={n}
            onClick={() => onChange?.(n)}
            className={cn(tabClasses(n === selected), "flex-1")}
          >
            {n}
          </button>
        ))}
      </div>
      {hint && <span className="text-body-3 text-text-primary">{hint}</span>}
    </div>
  );
}

export interface ScoreSummaryCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Review = the person confirms; Confirmed = done. Figma: `State`. */
  state?: "review" | "confirmed";
  /** Bo's suggested scores, shown as Metric Tiles (mood, progress, support needed). */
  scores: Pick<MetricTileProps, "metric" | "value" | "trend" | "trendLabel">[];
  /** Bo's explanation. Figma: `Why`. */
  why: string;
  /** Shown after confirming. Figma: `Confirmed note`. */
  confirmedNote?: string;
  title?: string;
  /** e.g. "Week of Dec 8 – 12". */
  meta?: string;
  onConfirm?: () => void;
  onAdjust?: () => void;
}

/**
 * End-of-check-in card: Bo shows suggested scores, explains why, and asks the person to confirm.
 * Review has Looks right / Adjust scores; Confirmed shows the completed status.
 */
export function ScoreSummaryCard({
  state = "review",
  scores,
  why,
  confirmedNote = "Confirmed by you · your dashboard is updated",
  title = "Your week at a glance",
  meta,
  onConfirm,
  onAdjust,
  className,
  ...props
}: ScoreSummaryCardProps) {
  return (
    <section
      aria-label={title}
      className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-24", className)}
      {...props}
    >
      <SectionHeader title={title} meta={meta} />
      <div className="grid grid-cols-3 gap-12">
        {scores.map((s) => (
          <MetricTile key={s.metric} {...s} />
        ))}
      </div>
      <p className="text-body-3 text-text-primary">{why}</p>
      {state === "review" ? (
        <div className="flex gap-12">
          <Button label="Looks right" size="md" onClick={onConfirm} />
          <Button label="Adjust scores" variant="secondary" size="md" onClick={onAdjust} />
        </div>
      ) : (
        <div className="flex items-center gap-12" role="status">
          <StatusLabel status="completed" />
          <span className="text-body-3 text-text-primary">{confirmedNote}</span>
        </div>
      )}
    </section>
  );
}

export interface ScoreAdjustCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** ScoreScale elements, one per score. */
  children: ReactNode;
  /** Figma: `Note`. */
  note?: string;
  title?: string;
  meta?: string;
  onSave?: () => void;
  onCancel?: () => void;
}

/** Lets someone change Bo's suggested check-in scores before saving. */
export function ScoreAdjustCard({
  children,
  note,
  title = "Adjust your scores",
  meta,
  onSave,
  onCancel,
  className,
  ...props
}: ScoreAdjustCardProps) {
  return (
    <section
      aria-label={title}
      className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-24", className)}
      {...props}
    >
      <SectionHeader title={title} meta={meta} />
      {children}
      {note && <p className="text-body-3 text-text-primary">{note}</p>}
      <div className="flex gap-12">
        <Button label="Save scores" size="md" onClick={onSave} />
        <Button label="Cancel" variant="ghost" size="md" onClick={onCancel} />
      </div>
    </section>
  );
}
