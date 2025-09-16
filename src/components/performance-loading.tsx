/**
 * Performance-optimized loading components
 * Provides better UX during loading states
 */

import React, { memo } from "react";
import { cn } from "@/lib/utils";

// Base skeleton component
export const Skeleton = memo(
  ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return (
      <div
        className={cn("animate-pulse rounded-md bg-muted", className)}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

// Loading spinner with different sizes
export const LoadingSpinner = memo(
  ({
    size = "md",
    className,
    ...props
  }: {
    size?: "sm" | "md" | "lg" | "xl";
    className?: string;
  } & React.HTMLAttributes<HTMLDivElement>) => {
    const sizeClasses = {
      sm: "h-4 w-4",
      md: "h-8 w-8",
      lg: "h-12 w-12",
      xl: "h-16 w-16",
    };

    return (
      <div
        className={cn("flex items-center justify-center", className)}
        {...props}
      >
        <div
          className={cn(
            "animate-spin rounded-full border-2 border-muted border-t-primary",
            sizeClasses[size]
          )}
        />
      </div>
    );
  }
);
LoadingSpinner.displayName = "LoadingSpinner";

// Card skeleton for product cards
export const ProductCardSkeleton = memo(() => (
  <div className="space-y-3">
    <Skeleton className="h-48 w-full" />
    <div className="space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-6 w-1/4" />
    </div>
  </div>
));
ProductCardSkeleton.displayName = "ProductCardSkeleton";

// Grid skeleton for product grids
export const ProductGridSkeleton = memo(({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
));
ProductGridSkeleton.displayName = "ProductGridSkeleton";

// Dashboard skeleton
export const DashboardSkeleton = memo(() => (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
      <Skeleton className="h-10 w-24" />
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-3 p-6 border rounded-lg">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-4" />
          </div>
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-24" />
        </div>
      ))}
    </div>

    {/* Content Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <Skeleton className="h-6 w-32" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 border rounded"
            >
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-6 w-12" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  </div>
));
DashboardSkeleton.displayName = "DashboardSkeleton";

// Page loading with progress
export const PageLoading = memo(
  ({
    message = "Loading...",
    showProgress = false,
    progress = 0,
  }: {
    message?: string;
    showProgress?: boolean;
    progress?: number;
  }) => (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
      <LoadingSpinner size="lg" />
      <div className="text-center space-y-2">
        <p className="text-lg font-medium">{message}</p>
        {showProgress && (
          <div className="w-64 bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
);
PageLoading.displayName = "PageLoading";

// Lazy loading wrapper with intersection observer
export const LazyLoadWrapper = memo(
  ({
    children,
    fallback = <Skeleton className="h-32 w-full" />,
    rootMargin = "50px",
    threshold = 0.1,
  }: {
    children: React.ReactNode;
    fallback?: React.ReactNode;
    rootMargin?: string;
    threshold?: number;
  }) => {
    const [isVisible, setIsVisible] = React.useState(false);
    const [ref, setRef] = React.useState<HTMLDivElement | null>(null);

    React.useEffect(() => {
      if (!ref) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { rootMargin, threshold }
      );

      observer.observe(ref);

      return () => observer.disconnect();
    }, [ref, rootMargin, threshold]);

    return <div ref={setRef}>{isVisible ? children : fallback}</div>;
  }
);
LazyLoadWrapper.displayName = "LazyLoadWrapper";

// Error boundary fallback
export const ErrorFallback = memo(
  ({ error, resetError }: { error: Error; resetError: () => void }) => (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4 p-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-destructive">
          Something went wrong
        </h2>
        <p className="text-muted-foreground max-w-md">
          {error.message || "An unexpected error occurred. Please try again."}
        </p>
      </div>
      <button
        onClick={resetError}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
      >
        Try again
      </button>
    </div>
  )
);
ErrorFallback.displayName = "ErrorFallback";

// Performance-aware image placeholder
export const ImagePlaceholder = memo(
  ({
    width,
    height,
    className,
  }: {
    width: number;
    height: number;
    className?: string;
  }) => (
    <div
      className={cn("bg-muted flex items-center justify-center", className)}
      style={{ width, height }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="text-muted-foreground"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="2"
          ry="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="8.5"
          cy="8.5"
          r="1.5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <polyline
          points="21,15 16,10 5,21"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
);
ImagePlaceholder.displayName = "ImagePlaceholder";

export default {
  Skeleton,
  LoadingSpinner,
  ProductCardSkeleton,
  ProductGridSkeleton,
  DashboardSkeleton,
  PageLoading,
  LazyLoadWrapper,
  ErrorFallback,
  ImagePlaceholder,
};
