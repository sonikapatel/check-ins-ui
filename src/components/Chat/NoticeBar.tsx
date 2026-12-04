import type { HTMLAttributes } from "react";
import { Badge } from "../Badge/Badge";
import { cn } from "@/lib/utils";

export interface NoticeBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Who will see this check-in. Figma: `Privacy`. */
  privacy?: "shared" | "private";
  /** One sentence explaining it. Figma: `Description`. */
  description: string;
  /** Badge text. Defaults to "Shared" / "Private"; e.g. "Shared with Sam". */
  badgeLabel?: string;
}

/** Privacy context under the chat title: who will see this check-in. */
export function NoticeBar({ privacy = "shared", description, badgeLabel, className, ...props }: NoticeBarProps) {
  const shared = privacy === "shared";
  return (
    <div className={cn("flex items-center gap-12", className)} {...props}>
      <Badge label={badgeLabel ?? (shared ? "Shared" : "Private")} tone={shared ? "info" : "neutral"} />
      <p className="text-body-2 text-text-secondary">{description}</p>
    </div>
  );
}
