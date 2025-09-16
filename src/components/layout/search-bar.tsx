/**
 * Search Bar component
 * Handles product search functionality
 */

"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

/**
 * Search Bar Component
 */
export function SearchBar({
  onSearch,
  placeholder = "Search products...",
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  const handleSearch = useCallback(() => {
    if (query.trim()) {
      // Navigate to search page with query
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);

      // Also call onSearch callback if provided
      if (onSearch) {
        onSearch(query.trim());
      }
    }
  }, [query, onSearch, router]);

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleSearch();
      }
    },
    [handleSearch]
  );

  return (
    <div className={`relative flex-1 max-w-md ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="pl-10 pr-4"
        />
        {query && (
          <Button
            size="sm"
            variant="ghost"
            onClick={handleSearch}
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
          >
            <Search className="h-3 w-3" />
          </Button>
        )}
      </div>

      {/* Search suggestions could be added here */}
      {isFocused && query && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-md shadow-lg z-50">
          {/* Search suggestions would go here */}
          <div className="p-2 text-sm text-muted-foreground">
            Press Enter to search for "{query}"
          </div>
        </div>
      )}
    </div>
  );
}
