import { cn } from "@/lib/utils";

/** Evenly spaced horizontal gridlines from the top, leaving the bottom for the axis line. */
export function gridlines(count: number) {
  return ({ offset }: { offset: { top?: number; height?: number } }) => {
    const top = offset.top ?? 0;
    const h = offset.height ?? 0;
    return Array.from({ length: count }, (_, i) => top + (h * i) / count);
  };
}

/** X-axis labels spread edge to edge under the plot (Figma: space-between, Body 3, Text/secondary). */
export function XLabels({ labels }: { labels: string[] }) {
  return (
    <div aria-hidden="true" className="flex justify-between">
      {labels.map((l, i) => (
        <span key={i} className="text-body-3 text-text-secondary">
          {l}
        </span>
      ))}
    </div>
  );
}

/** Screen-reader table of the plotted values. */
export function DataTable({
  caption,
  labels,
  series,
}: {
  caption: string;
  labels: string[];
  series: { label: string; data: (number | null)[] }[];
}) {
  return (
    <table className="sr-only">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Period</th>
          {series.map((s) => (
            <th key={s.label} scope="col">
              {s.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {labels.map((l, i) => (
          <tr key={i}>
            <th scope="row">{l}</th>
            {series.map((s) => (
              <td key={s.label}>{s.data[i] ?? "–"}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const plotClass = (className?: string) => cn("relative border-b border-chart-axis", className);
