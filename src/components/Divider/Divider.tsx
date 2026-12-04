import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** 1px horizontal rule (Border/subtle). */
export function Divider({ className, ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={cn("h-px w-full shrink-0 border-0 bg-border-subtle", className)} {...props} />;
}
