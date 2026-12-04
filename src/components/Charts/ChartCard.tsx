import type { HTMLAttributes, ReactNode } from "react";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import { cn } from "@/lib/utils";

export interface ChartCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** A `TabBar` on the right, e.g. to switch time range. */
  tabs?: ReactNode;
  /** Text on the right of the title. */
  meta?: string;
  /** A ghost `Button` on the right, e.g. "Need help?". */
  action?: ReactNode;
  /** Small label above the summary. Figma: `Summary overline`. */
  summaryOverline?: string;
  /** Written summary under the chart. Figma: `Show summary` + `Summary`. */
  summary?: string;
  /** The chart: a `LineChart` or `AreaChart`. Figma: `Type`. */
  children: ReactNode;
}

/** Card wrapper for a Line Chart or Area Chart, with an optional written summary. */
export function ChartCard({ title, tabs, meta, action, summaryOverline, summary, children, className, ...props }: ChartCardProps) {
  return (
    <section className={cn("flex flex-col gap-16 rounded-16 border border-border-subtle bg-surface-page p-24", className)} {...props}>
      <SectionHeader title={title} meta={meta} action={action} tabs={tabs} />
      {children}
      {summary && (
        <div className="flex flex-col gap-8">
          {summaryOverline && <span className="text-label-2-semibold text-text-secondary">{summaryOverline}</span>}
          <p className="text-body-2 text-text-primary">{summary}</p>
        </div>
      )}
    </section>
  );
}
