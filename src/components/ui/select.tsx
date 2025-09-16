// Lightweight Select component - replaces @radix-ui/react-select
"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  onValueChange?: (value: string) => void;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, onValueChange, onChange, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange?.(e);
      onValueChange?.(e.target.value);
    };

    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 appearance-none",
            className
          )}
          onChange={handleChange}
          {...props}
        />
        <ChevronDown className="absolute right-3 top-3 h-3 w-3 opacity-50 pointer-events-none" />
      </div>
    );
  }
);
Select.displayName = "Select";

interface SelectItemProps
  extends React.OptionHTMLAttributes<HTMLOptionElement> {
  children: React.ReactNode;
}

const SelectItem = React.forwardRef<HTMLOptionElement, SelectItemProps>(
  ({ className, children, ...props }, ref) => (
    <option
      ref={ref}
      className={cn(
        "relative cursor-default select-none py-1.5 pl-2 pr-8",
        className
      )}
      {...props}
    >
      {children}
    </option>
  )
);
SelectItem.displayName = "SelectItem";

// Compatibility aliases for existing code
const SelectTrigger = Select;
const SelectContent = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
const SelectValue = ({ placeholder }: { placeholder?: string }) => null;
const SelectGroup = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
const SelectLabel = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
const SelectSeparator = ({ className }: { className?: string }) => (
  <hr className={cn("my-1 h-px bg-border", className)} />
);
const SelectScrollUpButton = () => null;
const SelectScrollDownButton = () => null;

export {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};
