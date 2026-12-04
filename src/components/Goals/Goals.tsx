import type { HTMLAttributes } from "react";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import { StatusLabel } from "../StatusLabel/StatusLabel";
import type { StatusLabelProps } from "../StatusLabel/StatusLabel";
import { cn } from "@/lib/utils";

type GoalStatus = StatusLabelProps["status"];

export interface GoalTileProps extends Omit<HTMLAttributes<HTMLElement>, "onClick"> {
  /** Figma: `Goal`. */
  goal: string;
  /** Figma: `Date`. */
  date: string;
  /** The nested Status Label. */
  status?: GoalStatus;
  /** Figma: `State=Selected`. Hover is CSS. */
  selected?: boolean;
  /** Makes the tile a button (hover + selected states). */
  onClick?: () => void;
}

/** One goal in Goals Tracking: name on the left, status and date on the right. */
export function GoalTile({ goal, date, status = "completed", selected = false, onClick, className, ...props }: GoalTileProps) {
  const classes = cn(
    "flex w-full items-center gap-16 rounded-8 border p-24 text-left transition-colors",
    selected ? "border-border-action bg-surface-page" : "border-transparent bg-surface-primary",
    onClick && "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-border-focus",
    onClick && !selected && "hover:bg-surface-secondary",
    className,
  );
  const content = (
    <>
      <span className="flex-1 text-label-2-semibold text-text-secondary">{goal}</span>
      <span className="flex flex-col items-end gap-4">
        <StatusLabel status={status} />
        <span className="text-body-3 text-text-secondary">{date}</span>
      </span>
    </>
  );
  return onClick ? (
    <button type="button" aria-pressed={selected} onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  ) : (
    <div className={classes} {...props}>
      {content}
    </div>
  );
}

export interface GoalsTrackingCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Section title. Figma default: "Goals Tracking". */
  title?: string;
  /** Career path text on the right, e.g. "Product Designer → Senior Product Designer". */
  meta?: string;
  /** The goal tiles, left to right (Figma shows 3). */
  goals: { goal: string; date: string; status?: GoalStatus }[];
  /** Index of the selected goal. */
  selectedIndex?: number;
  onSelectGoal?: (index: number) => void;
}

/** Card with a section header and a row of `GoalTile`s. */
export function GoalsTrackingCard({
  title = "Goals Tracking",
  meta,
  goals,
  selectedIndex,
  onSelectGoal,
  className,
  ...props
}: GoalsTrackingCardProps) {
  return (
    <section className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-24", className)} {...props}>
      <SectionHeader title={title} meta={meta} />
      <div className="flex gap-24">
        {goals.map((g, i) => (
          <GoalTile
            key={i}
            {...g}
            className="flex-1"
            selected={selectedIndex === i}
            onClick={onSelectGoal ? () => onSelectGoal(i) : undefined}
          />
        ))}
      </div>
    </section>
  );
}
