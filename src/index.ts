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
