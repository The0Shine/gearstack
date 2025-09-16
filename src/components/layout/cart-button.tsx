/**
 * Cart Button component
 * Displays cart icon with item count and handles cart interactions
 */

"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartContext } from "@/contexts/cart-context";

interface CartButtonProps {
  className?: string;
}

/**
 * Cart Button Component
 */
export function CartButton({ className }: CartButtonProps) {
  const { getTotalItems, state } = useCartContext();

  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      className={`relative ${className}`}
    >
      <Link href="/cart">
        <ShoppingCart className="h-5 w-5" />
        {getTotalItems > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
          >
            {getTotalItems > 99 ? "99+" : getTotalItems}
          </Badge>
        )}
        <span className="sr-only">
          Shopping cart with {getTotalItems} items
        </span>
      </Link>
    </Button>
  );
}
