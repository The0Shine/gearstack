"use client";

import { memo, CSSProperties } from "react";

interface OptimizedTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  className?: string;
  style?: CSSProperties;
  priority?: boolean; // For LCP critical text
}

/**
 * Optimized Text Component for LCP Performance
 * Prevents layout shifts and optimizes font rendering
 */
export const OptimizedText = memo(
  ({
    children,
    as: Component = "p",
    className = "",
    style = {},
    priority = false,
  }: OptimizedTextProps) => {
    const optimizedStyle: CSSProperties = {
      ...style,
      // Optimize font rendering
      textRendering: "optimizeSpeed",
      // Prevent layout shifts
      minHeight: priority ? "1.2em" : undefined,
      // Improve performance
      willChange: priority ? "auto" : undefined,
      contain: "layout style",
    };

    return (
      <Component
        className={className}
        style={optimizedStyle}
        // Add font-display for critical text
        {...(priority && {
          "data-priority": "true",
          suppressHydrationWarning: true,
        })}
      >
        {children}
      </Component>
    );
  }
);

OptimizedText.displayName = "OptimizedText";

/**
 * Pre-configured optimized text components
 */
export const OptimizedH1 = memo((props: Omit<OptimizedTextProps, "as">) => (
  <OptimizedText as="h1" priority {...props} />
));

export const OptimizedH2 = memo((props: Omit<OptimizedTextProps, "as">) => (
  <OptimizedText as="h2" {...props} />
));

export const OptimizedP = memo((props: Omit<OptimizedTextProps, "as">) => (
  <OptimizedText as="p" {...props} />
));

OptimizedH1.displayName = "OptimizedH1";
OptimizedH2.displayName = "OptimizedH2";
OptimizedP.displayName = "OptimizedP";
