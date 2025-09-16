"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface OptimizedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  debounceMs?: number;
}

const OptimizedButton = React.memo(React.forwardRef<HTMLButtonElement, OptimizedButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, debounceMs = 0, onClick, children, disabled, ...props }, ref) => {
    const [isProcessing, setIsProcessing] = React.useState(false);
    const debounceTimeoutRef = React.useRef<NodeJS.Timeout>();
    const lastClickTimeRef = React.useRef<number>(0);

    // Optimized click handler with debouncing and immediate visual feedback
    const handleClick = React.useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading || isProcessing) {
        event.preventDefault();
        return;
      }

      const now = Date.now();
      
      // Debounce logic
      if (debounceMs > 0) {
        if (now - lastClickTimeRef.current < debounceMs) {
          event.preventDefault();
          return;
        }
        lastClickTimeRef.current = now;
      }

      // Immediate visual feedback
      setIsProcessing(true);
      
      // Clear any existing timeout
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }

      // Execute the actual click handler
      if (onClick) {
        // Use requestAnimationFrame for smooth execution
        requestAnimationFrame(() => {
          try {
            onClick(event);
          } catch (error) {
            console.error('Button click handler error:', error);
          } finally {
            // Reset processing state after a short delay
            debounceTimeoutRef.current = setTimeout(() => {
              setIsProcessing(false);
            }, 100);
          }
        });
      } else {
        // Reset immediately if no onClick handler
        setIsProcessing(false);
      }
    }, [onClick, disabled, loading, isProcessing, debounceMs]);

    // Cleanup timeout on unmount
    React.useEffect(() => {
      return () => {
        if (debounceTimeoutRef.current) {
          clearTimeout(debounceTimeoutRef.current);
        }
      };
    }, []);

    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading || isProcessing;

    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          (loading || isProcessing) && "opacity-70 cursor-wait",
          "transform transition-transform duration-75 active:scale-95"
        )}
        ref={ref}
        disabled={isDisabled}
        onClick={handleClick}
        {...props}
      >
        {loading || isProcessing ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            {typeof children === 'string' ? 'Processing...' : children}
          </div>
        ) : (
          children
        )}
      </Comp>
    );
  }
));

OptimizedButton.displayName = "OptimizedButton";

export { OptimizedButton, buttonVariants };
