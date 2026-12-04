import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import type { IconName } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

library.add(fas);

export type { IconName };
export type IconSize = 12 | 16 | 20 | 24 | 32;

export interface IconProps {
  /** Font Awesome 6 Free Solid name, same as the `Glyph` property in Figma (e.g. "circle-check"). */
  name: IconName;
  /** Pixel size. Matches the Figma icon sizes. */
  size?: IconSize;
  /** Accessible label. Leave empty for decorative icons (hidden from screen readers). */
  label?: string;
  className?: string;
}

/** Any icon in Check-Ins. Color comes from the parent's text color, or a `text-icon-*` class. */
export function Icon({ name, size = 16, label, className }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={["fas", name]}
      className={cn("shrink-0", className)}
      style={{ fontSize: size, width: size, height: size }}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
}
