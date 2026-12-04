import { useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Badge } from "../Badge/Badge";
import type { BadgeProps } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { PageDots } from "../PageDots/PageDots";
import { Icon } from "@/icons/Icon";
import { cn } from "@/lib/utils";

// Figma sizes with no matching spacing token, built from existing steps.
const ILLUSTRATION_W: CSSProperties = { width: "calc(var(--spacing-120) * 2)" }; // 240px
const MODAL_MAX: CSSProperties = { maxWidth: "calc(var(--spacing-120) * 10)" }; // 1200px

function IllustrationSlot({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div style={style} className={cn("flex shrink-0 items-center justify-center overflow-hidden rounded-16 bg-surface-secondary text-icon-tertiary", className)}>
      {children ?? <Icon name="image" size={24} />}
    </div>
  );
}

/* -------------------------------------------------------- TestimonialQuote */

export interface TestimonialQuoteProps extends HTMLAttributes<HTMLElement> {
  /** Figma: `Quote`. */
  quote: string;
  /** Figma: `Attribution`, e.g. "Team Member — Criteria Corp". */
  attribution: string;
}

/** Customer quote with attribution, used in marketing modals. */
export function TestimonialQuote({ quote, attribution, className, ...props }: TestimonialQuoteProps) {
  return (
    <figure className={cn("flex flex-col gap-8", className)} {...props}>
      <div className="flex gap-8">
        <span className="text-icon-action">
          <Icon name="quote-left" size={20} />
        </span>
        <blockquote className="flex-1 text-body-2 text-text-primary">{quote}</blockquote>
      </div>
      <figcaption className="text-label-2-semibold text-text-secondary">{attribution}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------- PromoBanner */

export interface PromoBannerProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Employee = single Learn More; Manager = Book demo + Learn more. Figma: `Audience`. */
  audience?: "employee" | "manager";
  /** Small caps line, e.g. "WEEKLY MANAGER CHECK-INS". */
  overline?: string;
  /** Badge next to the overline, e.g. { label: "BETA", tone: "info" }. */
  badge?: { label: string; tone?: BadgeProps["tone"] };
  title: string;
  body: string;
  onLearnMore?: () => void;
  onBookDemo?: () => void;
  /** Figma: `Show illustration`. */
  showIllustration?: boolean;
  /** Image for the 240×180 illustration area; a placeholder shows if empty. */
  illustration?: ReactNode;
}

/** Feature promotion banner. Employee = single Learn More; Manager = Book demo + Learn more. */
export function PromoBanner({
  audience = "employee",
  overline,
  badge,
  title,
  body,
  onLearnMore,
  onBookDemo,
  showIllustration = true,
  illustration,
  className,
  ...props
}: PromoBannerProps) {
  const manager = audience === "manager";
  return (
    <section className={cn("flex items-center gap-32 rounded-16 bg-surface-info p-32", className)} {...props}>
      <div className="flex flex-1 flex-col gap-12">
        {(overline || badge) && (
          <div className="flex items-center gap-8">
            {overline && <span className="text-label-3-semibold text-text-secondary">{overline}</span>}
            {badge && <Badge label={badge.label} tone={badge.tone ?? "info"} size="sm" />}
          </div>
        )}
        <h2 className="text-heading-2-semibold text-text-primary">{title}</h2>
        <p className="text-body-1 text-text-secondary">{body}</p>
        <div className="flex gap-12">
          {manager && <Button label="Book demo" variant="primary" size="md" onClick={onBookDemo} />}
          <Button label={manager ? "Learn more" : "Learn More"} variant="secondary" size="md" onClick={onLearnMore} />
        </div>
      </div>
      {showIllustration && (
        <IllustrationSlot style={ILLUSTRATION_W} className="aspect-4/3">
          {illustration}
        </IllustrationSlot>
      )}
    </section>
  );
}

/* ---------------------------------------------------------- LearnMoreModal */

export interface LearnMoreStep {
  /** e.g. "How It Works". */
  heading: string;
  bullets: string[];
  quote?: TestimonialQuoteProps;
  illustration?: ReactNode;
}

export interface LearnMoreModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Figma: "Learn more about Weekly Check-Ins". */
  title?: string;
  /** Usually three. */
  steps: LearnMoreStep[];
  /** Current step, starting at 1. Figma: `Step`. Leave undefined to let the modal manage itself. */
  step?: number;
  onStepChange?: (step: number) => void;
  /** Secondary action on steps before the last. Figma: "Preview experience". */
  previewLabel?: string;
  onPreview?: () => void;
  /** Buttons on the last step, e.g. "Contact us" (secondary) and "Start pilot" (primary). */
  finalActions?: ReactNode;
}

/** 3-step marketing carousel opened from Promo Banner "Learn more". 1200 wide = grid container. */
export function LearnMoreModal({
  open,
  onOpenChange,
  title = "Learn more about Weekly Check-Ins",
  steps,
  step,
  onStepChange,
  previewLabel = "Preview experience",
  onPreview,
  finalActions,
}: LearnMoreModalProps) {
  const [inner, setInner] = useState(1);
  const current = Math.min(Math.max(step ?? inner, 1), steps.length);
  const go = (s: number) => {
    if (step === undefined) setInner(s);
    onStepChange?.(s);
  };
  const s = steps[current - 1];
  const last = current === steps.length;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-surface-inverse/50" />
        <Dialog.Content
          style={MODAL_MAX}
          aria-describedby={undefined}
          className="fixed inset-x-24 top-1/2 z-50 mx-auto flex -translate-y-1/2 flex-col gap-24 rounded-16 bg-surface-page p-24 focus:outline-none"
        >
          <div className="flex items-center">
            <Dialog.Title className="flex-1 text-heading-3-semibold text-text-primary">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <IconButton icon="xmark" variant="ghost" size="md" aria-label="Close" />
            </Dialog.Close>
          </div>
          {s && (
            <div className="flex items-center gap-48">
              <IllustrationSlot className="aspect-6/5 basis-1/3">{s.illustration}</IllustrationSlot>
              <div className="flex flex-1 flex-col gap-24" aria-live="polite">
                <h3 className="text-heading-1 text-text-primary">{s.heading}</h3>
                <ul className="flex list-disc flex-col pl-24 text-body-1 text-text-primary">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {s.quote && <TestimonialQuote {...s.quote} />}
              </div>
            </div>
          )}
          <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center">
              {current > 1 && <IconButton icon="chevron-left" variant="secondary" size="md" aria-label="Previous" onClick={() => go(current - 1)} />}
            </div>
            <PageDots active={current} count={steps.length} onSelect={go} />
            <div className="flex flex-1 items-center justify-end gap-12">
              {last ? (
                finalActions
              ) : (
                <>
                  {onPreview && <Button label={previewLabel} variant="secondary" size="md" onClick={onPreview} />}
                  <IconButton icon="chevron-right" variant="primary" size="md" aria-label="Next" onClick={() => go(current + 1)} />
                </>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
