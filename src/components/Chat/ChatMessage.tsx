import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ChatMessageProps extends HTMLAttributes<HTMLDivElement> {
  /** Who is speaking. Figma: `Sender`. */
  sender?: "bot" | "user";
  /** Figma: `Message`. */
  message: string;
}

/**
 * One turn in the check-in conversation. Bot = plain text across the full column.
 * User = right-aligned bubble on Surface/info (90% of the column). Text wraps.
 */
export function ChatMessage({ sender = "bot", message, className, ...props }: ChatMessageProps) {
  if (sender === "user") {
    return (
      <div className={cn("flex justify-end", className)} {...props}>
        <p className="max-w-9/10 rounded-12 bg-surface-info p-16 text-body-2 text-text-primary">{message}</p>
      </div>
    );
  }
  return (
    <p className={cn("text-body-2 text-text-primary", className)} {...props}>
      {message}
    </p>
  );
}
