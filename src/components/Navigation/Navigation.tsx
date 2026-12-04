import { createContext, useContext } from "react";
import type { AnchorHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from "react";
import { Icon } from "@/icons/Icon";
import type { IconName } from "@/icons/Icon";
import { cn } from "@/lib/utils";

export type NavMode = "expanded" | "collapsed";
const NavModeContext = createContext<NavMode>("collapsed");

// Figma sizes with no matching spacing token, built from existing steps.
const EXPANDED_WIDTH: CSSProperties = { width: "calc(var(--spacing-112) * 2)" }; // 224px
const CONTENT_MAX: CSSProperties = { maxWidth: "calc(var(--spacing-120) * 10)" }; // 1200px

export interface NavItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  /** Figma: `Label`. Shown when expanded; the accessible name and hover title when collapsed. */
  label: string;
  /** Font Awesome 6 Solid name. Figma: `Icon`. */
  icon: IconName;
  /** Count bubble, e.g. unread messages. Figma: `Show count` + `Count`. */
  count?: number | string;
  /** Current page. Figma: `State=Selected`. Hover is CSS. */
  selected?: boolean;
  /** Defaults to the surrounding `SideNavigation` mode. Figma: `Mode`. */
  mode?: NavMode;
  /** Renders a button instead of a link when there is no `href`. */
  onClick?: () => void;
}

/**
 * Side-navigation row. Expanded shows icon + label; Collapsed shows icon only (count overlays the icon).
 * States: Default, Hover, Selected. Optional count bubble.
 */
export function NavItem({ label, icon, count, selected = false, mode, href, onClick, className, ...props }: NavItemProps) {
  const ctxMode = useContext(NavModeContext);
  const m = mode ?? ctxMode;
  const collapsed = m === "collapsed";
  const classes = cn(
    "group relative flex h-40 cursor-pointer items-center rounded-8 transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-border-focus",
    collapsed ? "w-40 justify-center" : "w-full gap-12 px-16",
    selected ? "bg-surface-inverse-selected" : "hover:bg-surface-inverse-hover",
    className,
  );
  const hasCount = count !== undefined && count !== "";
  const content = (
    <>
      <span className={cn(selected ? "text-icon-on-inverse" : "text-icon-on-inverse-subtle group-hover:text-icon-on-inverse")}>
        <Icon name={icon} size={16} />
      </span>
      <span
        className={cn(
          collapsed && "sr-only",
          selected ? "text-label-2-semibold text-text-on-inverse" : "text-label-2-medium text-text-on-inverse-subtle group-hover:text-text-on-inverse",
        )}
      >
        {label}
      </span>
      {hasCount && (
        <span
          className={cn(
            "flex h-16 items-center justify-center rounded-full px-4 text-caption-1-semibold text-text-on-inverse",
            selected ? "bg-surface-inverse" : "bg-surface-inverse-selected",
            collapsed && "absolute top-4 right-4",
          )}
        >
          <span className="sr-only">, </span>
          {count}
        </span>
      )}
    </>
  );
  const shared = { className: classes, title: collapsed ? label : undefined, "aria-current": selected ? ("page" as const) : undefined };
  return (
    <li className="list-none">
      {href || !onClick ? (
        <a href={href} onClick={onClick} {...shared} {...props}>
          {content}
        </a>
      ) : (
        <button type="button" onClick={onClick} {...shared}>
          {content}
        </button>
      )}
    </li>
  );
}

export interface SideNavigationProps extends HTMLAttributes<HTMLElement> {
  /** Expanded 224px or Collapsed 64px (the default in the 1728 screens). Figma: `Mode`. */
  mode?: NavMode;
  /** Called by the collapse control (expanded) or the logo (collapsed). */
  onModeChange?: (mode: NavMode) => void;
  /** Figma: "Product name". */
  productName?: string;
  /** Letter(s) in the logo tile. Figma: "Logo mark". */
  logoMark?: string;
  /** `NavItem`s. */
  children: ReactNode;
}

/**
 * App side navigation. Expanded 224px (logo, product name, collapse control, labeled items);
 * Collapsed 64px (icons only) — the default in the 1728 screens. Height fills the viewport.
 */
export function SideNavigation({
  mode = "collapsed",
  onModeChange,
  productName = "Check-Ins",
  logoMark = "C",
  children,
  className,
  style,
  ...props
}: SideNavigationProps) {
  const collapsed = mode === "collapsed";
  const logo = (
    <span aria-hidden="true" className="flex size-28 shrink-0 items-center justify-center rounded-8 bg-surface-inverse-selected text-label-2-bold text-text-on-inverse">
      {logoMark}
    </span>
  );
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus";
  return (
    <NavModeContext.Provider value={mode}>
      <nav
        aria-label="Main"
        style={collapsed ? style : { ...EXPANDED_WIDTH, ...style }}
        className={cn(
          "flex h-full shrink-0 flex-col gap-32 bg-surface-inverse pt-24 pb-8",
          collapsed ? "w-64 items-center px-12" : "px-16",
          className,
        )}
        {...props}
      >
        <div className="flex items-center gap-10">
          {collapsed && onModeChange ? (
            <button type="button" aria-label={`${productName}: expand navigation`} onClick={() => onModeChange("expanded")} className={cn("cursor-pointer rounded-8", focus)}>
              {logo}
            </button>
          ) : (
            logo
          )}
          {!collapsed && (
            <>
              <span className="flex-1 text-label-1-semibold text-text-on-inverse">{productName}</span>
              {onModeChange && (
                <button
                  type="button"
                  aria-label="Collapse navigation"
                  onClick={() => onModeChange("collapsed")}
                  className={cn("cursor-pointer rounded-4 text-icon-on-inverse-subtle hover:text-icon-on-inverse", focus)}
                >
                  <Icon name="angles-left" size={16} />
                </button>
              )}
            </>
          )}
        </div>
        <ul className={cn("flex flex-col gap-4", !collapsed && "w-full")}>{children}</ul>
      </nav>
    </NavModeContext.Provider>
  );
}

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** The `SideNavigation`. */
  nav: ReactNode;
  /** Page content, placed in the centered 1200px column. */
  children: ReactNode;
}

/** Desktop frame: side navigation + content area with a centered 1200px column (12-column grid). */
export function AppShell({ nav, children, className, ...props }: AppShellProps) {
  return (
    <div className={cn("flex h-screen bg-surface-page", className)} {...props}>
      {nav}
      <main className="flex flex-1 flex-col items-center overflow-auto px-24 py-48">
        <div style={CONTENT_MAX} className="flex w-full flex-col gap-24">
          {children}
        </div>
      </main>
    </div>
  );
}
