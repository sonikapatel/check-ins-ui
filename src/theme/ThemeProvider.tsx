import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type Theme = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  /** What the app asked for: "system", "light" or "dark". */
  theme: Theme;
  /** What is actually showing right now. */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const query = "(prefers-color-scheme: dark)";
const systemTheme = (): ResolvedTheme =>
  typeof window !== "undefined" && window.matchMedia?.(query).matches ? "dark" : "light";

export interface ThemeProviderProps {
  /** "system" (default) follows the OS. "light" or "dark" forces a mode. */
  defaultTheme?: Theme;
  children: ReactNode;
}

/**
 * Applies the Check-Ins light or dark mode.
 * "system" leaves `data-theme` off `<html>` so CSS follows the OS;
 * "light" or "dark" sets `data-theme` to force that mode.
 */
export function ThemeProvider({ defaultTheme = "system", children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [system, setSystem] = useState<ResolvedTheme>(systemTheme);

  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const onChange = () => setSystem(mq.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }, [theme]);

  const set = useCallback((t: Theme) => setTheme(t), []);
  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme: theme === "system" ? system : theme, setTheme: set }),
    [theme, system, set],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Read or change the current theme. Must be inside `ThemeProvider`. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
