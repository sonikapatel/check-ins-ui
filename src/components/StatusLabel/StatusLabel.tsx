import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type Status = "on-track" | "completed" | "at-risk" | "off-track" | "in-progress" | "not-started";

/** Label text and colors per status, exactly as in Figma. */
export const statusStyles: Record<Status, { label: string; dot: string; text: string }> = {
  "on-track": { label: "On Track", dot: "bg-icon-success", text: "text-text-success" },
  completed: { label: "Completed", dot: "bg-icon-success", text: "text-text-success" },
  "at-risk": { label: "At risk", dot: "bg-icon-warning", text: "text-text-warning" },
  "off-track": { label: "Off track", dot: "bg-icon-error", text: "text-text-error" },
  "in-progress": { label: "In progress", dot: "bg-icon-action", text: "text-text-action" },
  "not-started": { label: "Not started", dot: "bg-icon-tertiary", text: "text-text-tertiary" },
};

export interface StatusLabelProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: `Status`. */
  status?: Status;
  /** Hide the text for a dot-only indicator (the status stays readable by screen readers). Figma: `Show label`. */
  showLabel?: boolean;
}

/** Colored dot + label for goal and person status. Label text follows the status. */
export function StatusLabel({ status = "on-track", showLabel = true, className, ...props }: StatusLabelProps) {
  const s = statusStyles[status];
  return (
    <span className={cn("inline-flex items-center gap-8 text-body-3", s.text, className)} {...props}>
      <span aria-hidden className={cn("size-8 shrink-0 rounded-full", s.dot)} />
      <span className={showLabel ? undefined : "sr-only"}>{s.label}</span>
    </span>
  );
}
