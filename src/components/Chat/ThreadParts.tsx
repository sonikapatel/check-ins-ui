import type { HTMLAttributes, ReactNode } from "react";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { cn } from "@/lib/utils";

export interface ThreadDividerProps extends HTMLAttributes<HTMLDivElement> {
  /** Topic name in the middle, e.g. "About you". */
  label?: string;
}

/** Separates topics inside a chat thread. */
export function ThreadDivider({ label = "About you", className, ...props }: ThreadDividerProps) {
  return (
    <div role="separator" aria-label={label} className={cn("flex items-center justify-center gap-12", className)} {...props}>
      <span className="h-px flex-1 bg-border-subtle" />
      <Badge label={label} tone="neutral" />
      <span className="h-px flex-1 bg-border-subtle" />
    </div>
  );
}

export interface QuickRepliesProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Up to 3 suggested replies. Figma: the reply buttons + `Show reply 3`. */
  replies: string[];
  onSelect?: (reply: string) => void;
}

/** Suggested replies under a bot message (up to 3). */
export function QuickReplies({ replies, onSelect, className, ...props }: QuickRepliesProps) {
  return (
    <div role="group" aria-label="Suggested replies" className={cn("flex flex-wrap gap-8", className)} {...props}>
      {replies.slice(0, 3).map((r) => (
        <Button key={r} label={r} variant="secondary" shape="pill" onClick={() => onSelect?.(r)} />
      ))}
    </div>
  );
}

export interface ThreadNoteProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Figma: `Text`. */
  text: string;
  /** Optional trailing content, e.g. a "Return to dashboard" link. */
  children?: ReactNode;
}

/** System note at the end of a thread. */
export function ThreadNote({ text, children, className, ...props }: ThreadNoteProps) {
  return (
    <p className={cn("text-body-3 text-text-tertiary", className)} {...props}>
      {text}
      {children && <> {children}</>}
    </p>
  );
}
