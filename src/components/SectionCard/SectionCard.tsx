import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Body`. */
  body?: string;
  /** Small caps label, e.g. "BLOCKERS". Figma: `Show overline` + `Overline`. */
  overline?: string;
  /** Footer sentence. Figma: `Show footer` + `Detail`. */
  detail?: string;
  /** Footer link. Figma: `Show link` + `Link`. */
  link?: { label: string; href?: string; onClick?: () => void };
  /** Chart or custom content. Figma: `Show content slot`. */
  children?: ReactNode;
}

/**
 * Bordered content card (Next week's Goals, Energy Levels, Motivators, Strengths).
 * Full width (1200) or half (588) depending on its container. Optional overline, footer/link and a content slot.
 */
export function SectionCard({ title, body, overline, detail, link, children, className, ...props }: SectionCardProps) {
  return (
    <section
      className={cn("flex flex-col gap-8 rounded-12 border border-border-subtle bg-surface-page p-16", className)}
      {...props}
    >
      <h3 className="text-heading-3-medium text-text-secondary">{title}</h3>
      {body && <p className="text-body-3 text-text-primary">{body}</p>}
      {overline && <span className="text-label-3-semibold text-text-tertiary">{overline}</span>}
      {(detail || link) && (
        <div className="flex items-center">
          {detail && <p className="flex-1 text-body-3 text-text-primary">{detail}</p>}
          {link &&
            (link.href ? (
              <a href={link.href} onClick={link.onClick} className="text-label-2-semibold text-text-action hover:text-text-action-hover">
                {link.label}
              </a>
            ) : (
              <button type="button" onClick={link.onClick} className="cursor-pointer text-label-2-semibold text-text-action hover:text-text-action-hover">
                {link.label}
              </button>
            ))}
        </div>
      )}
      {children}
    </section>
  );
}
