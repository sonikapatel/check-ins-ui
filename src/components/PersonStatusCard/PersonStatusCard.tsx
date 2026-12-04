import type { HTMLAttributes } from "react";
import { Sparkline } from "../Charts/Sparkline";
import { cn } from "@/lib/utils";

const STATUS = {
  "on-track": { label: "On track", color: "text-text-success", trend: "up" },
  "not-achieving": { label: "Not achieving", color: "text-text-error", trend: "down" },
} as const;

export interface PersonStatusCardProps extends HTMLAttributes<HTMLElement> {
  /** Figma: `Name`, e.g. "Jordan Lee | VP of Engineering". */
  name: string;
  /** Avatar letters. Figma: `Initials`. */
  initials: string;
  /** Figma: `Description`. */
  description: string;
  /** Footer left, e.g. "10 WEEKS". Figma: `Duration`. */
  duration?: string;
  /** Footer right, e.g. "SENTIMENT 4.6 / 5". Figma: `Sentiment`. */
  sentiment?: string;
  /** Sets the headline color and sparkline direction. Figma: `Status`. */
  status?: keyof typeof STATUS;
  /** Grouped trend values for the sparkline, oldest first. */
  trendData?: number[];
}

/** Team member engagement summary with trend sparkline. 384 wide = 4 grid columns. */
export function PersonStatusCard({
  name,
  initials,
  description,
  duration,
  sentiment,
  status = "on-track",
  trendData,
  className,
  ...props
}: PersonStatusCardProps) {
  const s = STATUS[status];
  return (
    <article className={cn("flex flex-col gap-12 rounded-16 border border-border-subtle bg-surface-page p-24", className)} {...props}>
      <div className="flex items-center gap-12">
        <span aria-hidden="true" className="flex size-32 shrink-0 items-center justify-center rounded-full bg-surface-info text-caption-1-semibold text-text-info">
          {initials}
        </span>
        <h3 className="text-label-1-medium text-text-primary">{name}</h3>
      </div>
      <p className={cn("text-heading-3-semibold", s.color)}>{s.label}</p>
      <p className="text-body-3 text-text-secondary">{description}</p>
      <Sparkline trend={s.trend} data={trendData} />
      {(duration || sentiment) && (
        <div className="flex justify-between text-caption-2-semibold text-text-tertiary">
          <span>{duration}</span>
          <span>{sentiment}</span>
        </div>
      )}
    </article>
  );
}
