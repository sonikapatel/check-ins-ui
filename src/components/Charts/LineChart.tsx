import type { HTMLAttributes } from "react";
import { CartesianGrid, Line, LineChart as RLineChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { DataTable, XLabels, gridlines, plotClass } from "./chartParts";
import { cn } from "@/lib/utils";

export interface LineSeries {
  /** Legend name. Figma: `Series N label`. */
  label: string;
  /** One value per x label; use null for a gap. */
  data: (number | null)[];
}

export interface LineChartProps extends HTMLAttributes<HTMLElement> {
  /** X-axis labels. Figma: `X label 1–4`. */
  labels: string[];
  /** Up to 3 series, colored Chart/series-1…3. Figma: `Series 1–3 label`, `Show series 2/3`. */
  series: LineSeries[];
  /** Figma: `Show legend`. */
  showLegend?: boolean;
  /** Plot height in px. Figma: 220. */
  height?: number;
  /** Value range, e.g. [1, 5] for scores. Default: fit the data. */
  yDomain?: [number | "auto", number | "auto"];
  /** Accessible name for the chart and its data table. */
  caption?: string;
}

const COLORS = ["var(--chart-series-1)", "var(--chart-series-2)", "var(--chart-series-3)"];

/** Multi-series line chart (up to 3 series). Plot scales with width; colors from Chart/series-1…3. */
export function LineChart({
  labels,
  series,
  showLegend = true,
  height = 220,
  yDomain = ["auto", "auto"],
  caption = "Chart data",
  className,
  ...props
}: LineChartProps) {
  const shown = series.slice(0, 3);
  const rows = labels.map((x, i) => Object.fromEntries([["i", i], ["x", x], ...shown.map((s, j) => [`s${j}`, s.data[i] ?? null])]));
  return (
    <figure className={cn("flex flex-col gap-12", className)} {...props}>
      {showLegend && (
        <ul className="flex gap-16" aria-hidden="true">
          {shown.map((s, j) => (
            <li key={s.label} className="flex items-center gap-8">
              <span className="size-8 rounded-full" style={{ background: COLORS[j] }} />
              <span className="text-body-3 text-text-secondary">{s.label}</span>
            </li>
          ))}
        </ul>
      )}
      <div className={plotClass()} aria-hidden="true">
        <ResponsiveContainer width="100%" height={height} initialDimension={{ width: 600, height }}>
          <RLineChart data={rows} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
            <CartesianGrid vertical={false} stroke="var(--chart-gridline)" horizontalCoordinatesGenerator={gridlines(4)} />
            <XAxis hide dataKey="i" type="number" domain={[0, Math.max(rows.length - 1, 1)]} />
            <YAxis hide domain={yDomain} />
            {shown.map((s, j) => (
              <Line
                key={s.label}
                dataKey={`s${j}`}
                type="monotone"
                stroke={COLORS[j]}
                strokeWidth={2}
                dot={false}
                connectNulls={false}
                isAnimationActive={false}
              />
            ))}
          </RLineChart>
        </ResponsiveContainer>
      </div>
      <XLabels labels={labels} />
      <DataTable caption={caption} labels={labels} series={shown} />
    </figure>
  );
}
