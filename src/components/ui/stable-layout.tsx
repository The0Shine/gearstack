"use client";

import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface StableLayoutProps {
  children: ReactNode;
  className?: string;
  minHeight?: string;
  reserveSpace?: boolean;
}

/**
 * StableLayout component prevents Cumulative Layout Shift (CLS)
 * by reserving space for content before it loads
 */
export function StableLayout({
  children,
  className,
  minHeight = "auto",
  reserveSpace = true,
}: StableLayoutProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Mark as loaded after a short delay to prevent flash
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "transition-all duration-200",
        reserveSpace && !isLoaded && "animate-pulse bg-muted/20",
        className
      )}
      style={{ minHeight: reserveSpace ? minHeight : "auto" }}
    >
      <div
        className={cn(
          "transition-opacity duration-300",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Grid layout that prevents layout shifts
 */
interface StableGridProps {
  children: ReactNode;
  columns?: number;
  gap?: string;
  className?: string;
  itemMinHeight?: string;
}

export function StableGrid({
  children,
  columns = 3,
  gap = "1.5rem",
  className,
  itemMinHeight = "300px",
}: StableGridProps) {
  return (
    <div
      className={cn("grid", className)}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Card wrapper that maintains consistent dimensions
 */
interface StableCardProps {
  children: ReactNode;
  className?: string;
  aspectRatio?: string;
  minHeight?: string;
}

export function StableCard({
  children,
  className,
  aspectRatio,
  minHeight = "300px",
}: StableCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className
      )}
      style={{
        aspectRatio,
        minHeight: aspectRatio ? "auto" : minHeight,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Image container that prevents layout shift
 */
interface StableImageContainerProps {
  children: ReactNode;
  aspectRatio: string;
  className?: string;
}

export function StableImageContainer({
  children,
  aspectRatio,
  className,
}: StableImageContainerProps) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ aspectRatio }}
    >
      {children}
    </div>
  );
}

/**
 * Text container that reserves space for content
 */
interface StableTextProps {
  children: ReactNode;
  lines?: number;
  className?: string;
}

export function StableText({
  children,
  lines = 1,
  className,
}: StableTextProps) {
  const lineHeight = 1.5;
  const minHeight = `${lines * lineHeight}em`;

  return (
    <div
      className={cn("transition-all duration-200", className)}
      style={{ minHeight }}
    >
      {children}
    </div>
  );
}

/**
 * Button container that prevents layout shift during loading states
 */
interface StableButtonProps {
  children: ReactNode;
  className?: string;
  width?: string;
  height?: string;
}

export function StableButton({
  children,
  className,
  width = "auto",
  height = "2.5rem",
}: StableButtonProps) {
  return (
    <div
      className={cn("inline-flex items-center justify-center", className)}
      style={{ width, height }}
    >
      {children}
    </div>
  );
}

/**
 * Section wrapper that maintains consistent spacing
 */
interface StableSectionProps {
  children: ReactNode;
  className?: string;
  padding?: string;
  minHeight?: string;
}

export function StableSection({
  children,
  className,
  padding = "4rem 0",
  minHeight,
}: StableSectionProps) {
  return (
    <section
      className={cn("w-full", className)}
      style={{ padding, minHeight }}
    >
      <div className="container mx-auto px-4">
        {children}
      </div>
    </section>
  );
}
