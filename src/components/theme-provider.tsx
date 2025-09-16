"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// Import type directly from next-themes instead of dist/types
type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
