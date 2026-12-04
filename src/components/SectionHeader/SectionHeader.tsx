import type { HTMLAttributes, ReactNode } from "react";
import { Tag } from "../Tag/Tag";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Small = Heading 3, Large = Heading 2. Figma: `Size`. */
  size?: "small" | "large";
  /** Tag next to the title (e.g. "Powered by AI"). Figma: `Show tag`. */
  tag?: string;
  /** Text on the right (e.g. "Week of Dec 8 – 12"). Figma: `Show meta` + `Meta`. */
  meta?: string;
  /** A ghost `Button` on the right. Figma: `Show action`. */
  action?: ReactNode;
  /** A `TabBar` on the right. Figma: `Show tabs`. */
  tabs?: ReactNode;
}

/** Card/section heading with optional tag, meta text, ghost action or tab bar on the right. */
export function SectionHeader({ title, size = "small", tag, meta, action, tabs, className, ...props }: SectionHeaderProps) {
  const Heading = size === "large" ? "h2" : "h3";
  const hasRight = meta || action || tabs;
  return (
    <div className={cn("flex items-center justify-between gap-16", className)} {...props}>
      <div className="flex items-center gap-12">
        <Heading className={cn("text-text-primary", size === "large" ? "text-heading-2-semibold" : "text-heading-3-semibold")}>
          {title}
        </Heading>
        {tag && <Tag label={tag} tone="info" />}
      </div>
      {hasRight && (
        <div className="flex items-center gap-12">
          {meta && <span className="text-body-2 text-text-secondary">{meta}</span>}
          {action}
          {tabs}
        </div>
      )}
    </div>
  );
}
