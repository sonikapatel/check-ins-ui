import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { tokenNames } from "./tokens.generated";

// Teach tailwind-merge the Check-Ins scales. Without this it can't tell that
// `text-label-2-semibold` (a text style) and `text-text-action` (a color) don't conflict.
const twMerge = extendTailwindMerge({
  override: {
    theme: {
      text: [...tokenNames.text],
      spacing: [...tokenNames.spacing],
      radius: [...tokenNames.radius],
      shadow: [...tokenNames.shadow],
    },
  },
});

/** Merge class names; later classes win over conflicting earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
