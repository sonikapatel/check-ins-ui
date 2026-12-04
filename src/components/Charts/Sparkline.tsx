import type { SVGAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SparklineProps extends Omit<SVGAttributes<SVGSVGElement>, "children"> {
  /** Up = Chart/positive, Down = Chart/negative. Figma: `Trend`. */
  trend?: "up" | "down";
  /** Values, oldest first. Defaults to a sample shape for the trend. */
  data?: number[];
}

const SAMPLE = { up: [3.1, 3.3, 3.2, 3.6, 3.5, 4.1, 4.6], down: [4.4, 4.2, 4.3, 3.8, 3.9, 3.3, 2.9] };

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
function smoothPath(pts: [number, number][]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0]![0]},${pts[0]![1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** Compact trend chart for cards. Up = Chart/positive, Down = Chart/negative. Decorative: put the meaning in nearby text. */
export function Sparkline({ trend = "up", data, className, ...props }: SparklineProps) {
  const values = data && data.length > 1 ? data : SAMPLE[trend];
  const W = 100;
  const H = 64;
  const pad = 4;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i): [number, number] => [
    (i / (values.length - 1)) * W,
    pad + (1 - (v - min) / span) * (H - pad * 2),
  ]);
  const line = smoothPath(pts);
  const area = `${line} L${W},${H} L0,${H} Z`;
  const color = trend === "up" ? "var(--chart-positive)" : "var(--chart-negative)";
  const fill = trend === "up" ? "var(--chart-positive-fill)" : "var(--chart-negative-fill)";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("block h-64 w-full", className)}
      {...props}
    >
      <path d={area} fill={fill} stroke="none" />
      <path d={line} fill="none" stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  );
}
