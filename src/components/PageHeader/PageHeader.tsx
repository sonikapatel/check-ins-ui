import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Large = H1 (Heading 1), Medium = H2 (Heading 2). Figma: `Size`. */
  size?: "large" | "medium";
  /** Small label above the title, e.g. "HI AMY,". Figma: `Show overline` + `Overline`. */
  overline?: string;
  /** Description under the title. Figma: `Show subtitle` + `Subtitle`. */
  subtitle?: string;
  /** A secondary `Button` on the right. Figma: `Show action`. */
  action?: ReactNode;
}

/** Page-level title with optional overline, description and action. */
export function PageHeader({ title, size = "large", overline, subtitle, action, className, ...props }: PageHeaderProps) {
  const H = size === "large" ? "h1" : "h2";
  return (
    <header className={cn("flex items-end justify-between gap-24", className)} {...props}>
      <div className="flex flex-1 flex-col gap-4">
        {overline && <span className="text-label-2-semibold text-text-tertiary">{overline}</span>}
        <H className={cn("text-text-primary", size === "large" ? "text-heading-1-semibold" : "text-heading-2-semibold")}>{title}</H>
        {subtitle && <p className="text-body-1 text-text-secondary">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}
