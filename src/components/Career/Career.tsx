import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { Tag } from "../Tag/Tag";
import { Icon } from "@/icons/Icon";
import { cn } from "@/lib/utils";

export type ProjectLink = string | { label: string; href: string };

export interface ProjectCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Link 1`, `Show link 2` + `Link 2`. */
  links?: ProjectLink[];
  /** Sign-off tag, e.g. "S/O Aiyu Chen". */
  tag?: string;
  /** Shows the 80px thumbnail area. Figma: `Show thumbnail`. */
  showThumbnail?: boolean;
  /** Image or preview inside the thumbnail area. */
  thumbnail?: ReactNode;
}

/** Completed project in Career History, with sign-off tag. */
export function ProjectCard({ title, links = [], tag, showThumbnail = false, thumbnail, className, ...props }: ProjectCardProps) {
  return (
    <article className={cn("flex flex-col gap-8 rounded-16 bg-surface-warning p-16", className)} {...props}>
      {showThumbnail && <div className="h-80 overflow-hidden rounded-8 bg-surface-page">{thumbnail}</div>}
      <h4 className="text-label-1-semibold text-text-primary">{title}</h4>
      {links.map((l, i) =>
        typeof l === "string" ? (
          <span key={i} className="text-body-3 text-text-secondary">{l}</span>
        ) : (
          <a key={i} href={l.href} className="text-body-3 text-text-secondary underline-offset-2 hover:underline">
            {l.label}
          </a>
        ),
      )}
      {tag && (
        <div>
          <Tag label={tag} tone="neutral" />
        </div>
      )}
    </article>
  );
}

export interface AddProjectSlotProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma: `Label`. */
  label?: string;
}

/** Empty day slot; resize height to fill the column. Starts adding a project. */
export function AddProjectSlot({ label = "Add completed project", className, type = "button", ...props }: AddProjectSlotProps) {
  return (
    <button
      type={type}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-8 rounded-16 bg-surface-info p-16 text-icon-primary transition-colors",
        "hover:bg-surface-info-hover focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-border-focus",
        className,
      )}
      {...props}
    >
      <Icon name="circle-plus" size={24} />
      <span className="text-body-3 text-text-primary">{label}</span>
    </button>
  );
}

export interface DayHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: `Date`, e.g. "Nov 10, 2025". */
  date: string;
  /** Figma: `Weekday`, e.g. "Monday". */
  weekday: string;
}

/** Column heading in the week board. */
export function DayHeader({ date, weekday, className, ...props }: DayHeaderProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)} {...props}>
      <span className="text-label-2-medium text-text-primary">{date}</span>
      <span className="text-body-3 text-text-secondary">{weekday}</span>
    </div>
  );
}
