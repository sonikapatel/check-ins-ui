import type { HTMLAttributes } from "react";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { cn } from "@/lib/utils";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export interface SummaryCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: `Title`, e.g. "Summary for Sam". */
  title: string;
  /** The points that would be shared. Figma: `Summary points`. */
  summaryPoints: string[];
  /** Pending = waiting for the person's choice; Sent / Private confirm the outcome. Figma: `Status`. */
  status?: "pending" | "sent" | "private";
  /** Send / Edit / Keep private buttons (pending only). Figma: `Show actions`. */
  showActions?: boolean;
  /** Who receives the summary, e.g. "Sam". Used in the badge, meta and footnote. */
  recipient?: string;
  /** When it was shared (sent only), e.g. "Shared Thursday, 4:12 PM". */
  sentAt?: string;
  onSend?: () => void;
  onEdit?: () => void;
  onKeepPrivate?: () => void;
}

/**
 * Manager-facing summary the employee reviews in chat. This is the consent step:
 * nothing is shared until the person picks Send. Pending shows Send / Edit / Keep private;
 * Sent and Private confirm the outcome.
 */
export function SummaryCard({
  title,
  summaryPoints,
  status = "pending",
  showActions = true,
  recipient = "your manager",
  sentAt = "Shared just now",
  onSend,
  onEdit,
  onKeepPrivate,
  className,
  ...props
}: SummaryCardProps) {
  const copy = {
    pending: {
      badge: <Badge label="Review before sending" tone="info" />,
      meta: `Only this summary goes to ${recipient}`,
      footnote: `${cap(recipient)} sees this summary, not your full conversation.`,
    },
    sent: {
      badge: <Badge label={`Sent to ${recipient}`} tone="success" />,
      meta: sentAt,
      footnote: `${cap(recipient)} will see this before your next 1:1.`,
    },
    private: {
      badge: <Badge label="Kept private" tone="neutral" />,
      meta: "Not shared",
      footnote: "Only you can see this summary.",
    },
  }[status];

  return (
    <section
      aria-label={title}
      className={cn("flex flex-col gap-12 rounded-16 border border-border-subtle bg-surface-page p-16", className)}
      {...props}
    >
      <div className="flex items-center gap-8">
        {copy.badge}
        <span className="text-body-4 text-text-tertiary">{copy.meta}</span>
      </div>
      <h3 className="text-label-1-semibold text-text-primary">{title}</h3>
      <ul className="flex flex-col text-body-3 text-text-primary">
        {summaryPoints.map((p) => (
          <li key={p} className="flex gap-8">
            <span aria-hidden>•</span>
            {p}
          </li>
        ))}
      </ul>
      {status === "pending" && showActions && (
        <div className="flex gap-8">
          <Button label={`Send to ${recipient}`} shape="pill" onClick={onSend} />
          <Button label="Edit" variant="secondary" shape="pill" onClick={onEdit} />
          <Button label="Keep private" variant="secondary" shape="pill" onClick={onKeepPrivate} />
        </div>
      )}
      <p className="text-body-4 text-text-tertiary">{copy.footnote}</p>
    </section>
  );
}
