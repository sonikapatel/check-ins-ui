import type { HTMLAttributes } from "react";
import { Area, AreaChart as RAreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import type { ChartTooltipProps } from "./ChartTooltip";
import { DataTable, XLabels, gridlines, plotClass } from "./chartParts";
import { cn } from "@/lib/utils";

export interface AreaChartProps extends HTMLAttributes<HTMLElement> {
  /** X-axis labels. Figma: `X label 1–4`. */
  labels: string[];
  /** One value per label. */
  data: number[];
  /** Index of the highlighted point (selection). */
  highlightIndex?: number;
  /** Dot on the highlighted point. Figma: `Show data point`. */
  showDataPoint?: boolean;
  /** Tooltip next to the highlighted point. Figma: `Show tooltip`. */
  showTooltip?: boolean;
  /** Tooltip content (a `ChartTooltip`). */
  tooltip?: ChartTooltipProps;
  /** Plot height in px. Figma: 160. */
  height?: number;
  yDomain?: [number | "auto", number | "auto"];
  /** Series name for the data table. */
  seriesLabel?: string;
  /** Accessible name for the chart and its data table. */
  caption?: string;
}

/** Single-series area chart with an optional highlighted point and `ChartTooltip`. */
export function AreaChart({
  labels,
  data,
  highlightIndex,
  showDataPoint = true,
  showTooltip = true,
  tooltip,
  height = 160,
  yDomain = ["auto", "auto"],
  seriesLabel = "Value",
  caption = "Chart data",
  className,
  ...props
}: AreaChartProps) {
  const rows = labels.map((x, i) => ({ i, x, v: data[i] ?? null }));
  const hi = highlightIndex !== undefined && highlightIndex >= 0 && highlightIndex < rows.length ? highlightIndex : undefined;
  const pct = hi !== undefined && rows.length > 1 ? (hi / (rows.length - 1)) * 100 : 0;
  const flip = pct > 60;
  return (
    <figure className={cn("flex flex-col gap-12", className)} {...props}>
      <div className={plotClass()}>
        <div aria-hidden="true">
          <ResponsiveContainer width="100%" height={height} initialDimension={{ width: 600, height }}>
            <RAreaChart data={rows} margin={{ top: 6, right: 6, bottom: 2, left: 6 }}>
              <CartesianGrid vertical={false} stroke="var(--chart-gridline)" horizontalCoordinatesGenerator={gridlines(2)} />
              <XAxis hide dataKey="i" type="number" domain={[0, Math.max(rows.length - 1, 1)]} />
              <YAxis hide domain={yDomain} />
              <Area
                dataKey="v"
                type="monotone"
                stroke="var(--chart-series-soft)"
                strokeWidth={2}
                fill="var(--chart-area-fill)"
                fillOpacity={1}
                isAnimationActive={false}
              />
              {hi !== undefined && showDataPoint && rows[hi]?.v != null && (
                <ReferenceDot x={hi} y={rows[hi]!.v!} r={5} fill="var(--chart-series-1)" stroke="none" ifOverflow="visible" />
              )}
            </RAreaChart>
          </ResponsiveContainer>
        </div>
        {hi !== undefined && showTooltip && tooltip && (
          <ChartTooltip
            {...tooltip}
            className={cn("absolute top-0 z-10", flip ? "-ml-16 -translate-x-full" : "ml-16", tooltip.className)}
            style={{ left: `${pct}%`, ...tooltip.style }}
          />
        )}
      </div>
      <XLabels labels={labels} />
      <DataTable caption={caption} labels={labels} series={[{ label: seriesLabel, data }]} />
    </figure>
  );
}
