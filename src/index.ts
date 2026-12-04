// @check-ins/ui — public API. Import styles once at the app root:
//   import "@check-ins/ui/styles.css";
import "./styles/globals.css";

export { cn } from "./lib/utils";
export { ThemeProvider, useTheme } from "./theme/ThemeProvider";
export type { Theme, ResolvedTheme, ThemeProviderProps } from "./theme/ThemeProvider";
export { Icon } from "./icons/Icon";
export type { IconName, IconProps, IconSize } from "./icons/Icon";
export { Button, buttonVariants } from "./components/Button";
export type { ButtonProps } from "./components/Button";
export * from "./components/IconButton";
export * from "./components/Badge";
export * from "./components/Tag";
export * from "./components/StatusLabel";
export * from "./components/Tabs";
export * from "./components/Divider";
export * from "./components/Overlay";
export * from "./components/SectionHeader";
export * from "./components/MetricTile";
export * from "./components/SectionCard";
export * from "./components/PageHeader";
export * from "./components/PersonHeader";
export * from "./components/GreetingHeader";
export * from "./components/Chat";
export * from "./components/PageDots";
export * from "./components/FocusCard";
export * from "./components/Goals";
export * from "./components/Career";
