import type { HTMLAttributes } from "react";
import { NoticeBar } from "./NoticeBar";
import type { NoticeBarProps } from "./NoticeBar";
import { cn } from "@/lib/utils";

export interface ChatHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`. */
  title: string;
  /** Notice Bar: who will see this check-in. */
  privacy?: NoticeBarProps["privacy"];
  description: string;
  badgeLabel?: string;
}

/** Centered chat title with the Notice Bar (Shared / Private). Top of every check-in. */
export function ChatHeader({ title, privacy, description, badgeLabel, className, ...props }: ChatHeaderProps) {
  return (
    <header className={cn("flex flex-col items-center gap-8", className)} {...props}>
      <h1 className="text-heading-3-semibold text-text-primary">{title}</h1>
      <NoticeBar privacy={privacy} description={description} badgeLabel={badgeLabel} />
    </header>
  );
}
