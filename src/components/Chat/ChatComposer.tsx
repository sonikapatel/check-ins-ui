import { useState } from "react";
import type { FormEvent } from "react";
import { IconButton } from "../IconButton/IconButton";
import { cn } from "@/lib/utils";

export interface ChatComposerProps {
  /** Placeholder. Figma: `Text`. */
  text?: string;
  /** After the check-in closes. Figma: `State=Disabled`. (Focus and Typing are live states.) */
  disabled?: boolean;
  /** Controlled value. Leave out to let the composer manage its own text. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Called with the trimmed message when the person presses Send or Enter. */
  onSend?: (message: string) => void;
  /** Accessible name for the input. */
  label?: string;
  className?: string;
}

/**
 * Message input pinned below the conversation. Send stays disabled until there is text;
 * the whole composer is disabled after the check-in closes.
 */
export function ChatComposer({
  text = "Add anything else, or send your summary…",
  disabled = false,
  value,
  onValueChange,
  onSend,
  label = "Message Bo",
  className,
}: ChatComposerProps) {
  const [inner, setInner] = useState("");
  const current = value ?? inner;
  const setValue = (v: string) => (onValueChange ? onValueChange(v) : setInner(v));
  const canSend = !disabled && current.trim().length > 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    onSend?.(current.trim());
    if (value === undefined) setInner("");
  };

  return (
    <form
      onSubmit={submit}
      className={cn(
        "flex items-center gap-12 rounded-full border py-8 pr-8 pl-16 transition-colors",
        disabled
          ? "border-border-disabled bg-surface-primary"
          : "border-border-secondary bg-surface-page focus-within:border-border-focus focus-within:outline-1 focus-within:outline-border-focus",
        className,
      )}
    >
      <input
        aria-label={label}
        value={current}
        onChange={(e) => setValue(e.target.value)}
        placeholder={text}
        disabled={disabled}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-body-2 text-text-primary outline-none placeholder:text-text-tertiary",
          "disabled:cursor-not-allowed disabled:text-text-disabled disabled:placeholder:text-text-disabled",
        )}
      />
      <IconButton type="submit" icon="arrow-up" aria-label="Send" size="sm" disabled={!canSend} />
    </form>
  );
}
