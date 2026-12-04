import type { CSSProperties, HTMLAttributes } from "react";
import { Button } from "../Button/Button";
import { cn } from "@/lib/utils";

export interface ChartTooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: `Title`, e.g. "Week of 11/10". */
  title: string;
  /** Figma: `Subtitle`, e.g. "Dip in Sentiment". */
  subtitle?: string;
  /** Figma: `Body`. */
  body?: string;
  /** Figma: `Show action`. */
  showAction?: boolean;
  /** Figma default: "View summary". */
  actionLabel?: string;
  onAction?: () => void;
}

// Figma width is 232px; there is no 232 spacing token, so build it from one (116 × 2).
const WIDTH: CSSProperties = { width: "calc(var(--spacing-116) * 2)" };

/** Hover/selection tooltip for charts (e.g. Energy Levels). Raised surface with Elevation/3. */
export function ChartTooltip({
  title,
  subtitle,
  body,
  showAction = true,
  actionLabel = "View summary",
  onAction,
  className,
  style,
  ...props
}: ChartTooltipProps) {
  return (
    <div
      role="group"
      aria-label={title}
      style={{ ...WIDTH, ...style }}
      className={cn("flex flex-col gap-4 rounded-8 bg-surface-raised p-16 shadow-3", className)}
      {...props}
    >
      <span className="text-label-2-bold text-text-primary">{title}</span>
      {subtitle && <span className="text-body-3 text-text-tertiary">{subtitle}</span>}
      {body && <p className="text-body-3 text-text-primary">{body}</p>}
      {showAction && (
        <div className="pt-8">
          <Button label={actionLabel} variant="secondary" size="sm" onClick={onAction} />
        </div>
      )}
    </div>
  );
}
