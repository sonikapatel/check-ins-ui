import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type Trend = "neutral" | "up" | "down";

const trendStyle: Record<Trend, { color: string; label: string }> = {
  neutral: { color: "text-text-secondary", label: "No change since last 2 weeks" },
  up: { color: "text-text-success", label: "▲ 8% vs last 2 weeks" },
  down: { color: "text-text-error", label: "▼ 5% vs last 2 weeks" },
};

export interface MetricTileProps extends HTMLAttributes<HTMLDivElement> {
  /** What is measured. Figma: `Metric`. */
  metric: string;
  /** The number. Figma: `Value`. */
  value: string;
  /** Neutral, Up (success) or Down (error). Figma: `Trend`. */
  trend?: Trend;
  /** Trend sentence under the value, e.g. "▲ 8% vs last 2 weeks". Defaults to the Figma sample for the trend. */
  trendLabel?: string;
}

/** KPI tile (3 columns of the grid, 282px). Trend colors: Neutral, Up (success), Down (error). */
export function MetricTile({ metric, value, trend = "neutral", trendLabel, className, ...props }: MetricTileProps) {
  const t = trendStyle[trend];
  return (
    <div className={cn("flex flex-col gap-16 rounded-16 bg-surface-page p-16 shadow-4", className)} {...props}>
      <span className="text-label-1-medium text-text-primary">{metric}</span>
      <span className="text-heading-1-semibold text-text-primary">{value}</span>
      <span className={cn("text-body-3-medium", t.color)}>{trendLabel ?? t.label}</span>
    </div>
  );
}
