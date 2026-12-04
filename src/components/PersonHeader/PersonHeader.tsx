import type { HTMLAttributes } from "react";
import { StatusLabel } from "../StatusLabel/StatusLabel";
import type { Status } from "../StatusLabel/StatusLabel";
import { cn } from "@/lib/utils";

export interface PersonHeaderProps extends HTMLAttributes<HTMLElement> {
  /** Figma: `Name`. */
  name: string;
  /** Figma: `Role`. */
  role: string;
  /** e.g. "On par for a promotion on Q1 2026". Figma: `Detail`. */
  detail?: string;
  /** Status Label on the right. */
  status?: Status;
}

/** Report heading: name, role, promotion note and Status Label. */
export function PersonHeader({ name, role, detail, status = "on-track", className, ...props }: PersonHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-4", className)} {...props}>
      <div className="flex items-center justify-between">
        <h2 className="text-heading-3-semibold text-text-primary">{name}</h2>
        <span className="text-body-2 text-text-secondary">{role}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-body-2 text-text-secondary">{detail}</span>
        <StatusLabel status={status} />
      </div>
    </header>
  );
}
