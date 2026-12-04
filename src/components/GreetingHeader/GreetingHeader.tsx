import type { HTMLAttributes } from "react";
import { Icon } from "@/icons/Icon";
import { cn } from "@/lib/utils";

export interface GreetingHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Figma: `Subtitle`. */
  subtitle?: string;
  /** Bo avatar on the left. Figma: `Show avatar`. */
  showAvatar?: boolean;
}

/** Personalized page greeting with Bo avatar. */
export function GreetingHeader({ title, subtitle, showAvatar = true, className, ...props }: GreetingHeaderProps) {
  return (
    <header className={cn("flex items-center gap-24", className)} {...props}>
      {showAvatar && (
        <div className="flex size-80 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-icon-primary">
          <Icon name="robot" size={24} label="Bo" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4">
        <h1 className="text-heading-1-semibold text-text-primary">{title}</h1>
        {subtitle && <p className="text-body-1 text-text-secondary">{subtitle}</p>}
      </div>
    </header>
  );
}
