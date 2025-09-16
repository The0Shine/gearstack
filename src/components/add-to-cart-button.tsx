"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart, Plus } from "lucide-react"
import { useCartContext } from "@/contexts/cart-context"

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  inStock: boolean;
  maxQuantity: number;
}

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
  showIcon?: boolean;
}

export function AddToCartButton({ 
  product, 
  quantity = 1, 
  variant = "default",
  size = "default",
  className = "",
  showIcon = true
}: AddToCartButtonProps) {
  const { addItem, isInCart } = useCartContext();

  const handleAddToCart = () => {
    if (!product.inStock) return;
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity,
      image: product.image,
      category: product.category,
      inStock: product.inStock,
      maxQuantity: product.maxQuantity,
    });
  };

  const inCart = isInCart(product.id);

  return (
    <Button
      onClick={handleAddToCart}
      disabled={!product.inStock}
      variant={variant}
      size={size}
      className={className}
    >
      {showIcon && (
        inCart ? <Plus className="mr-2 h-4 w-4" /> : <ShoppingCart className="mr-2 h-4 w-4" />
      )}
      {!product.inStock 
        ? "Out of Stock" 
        : inCart 
          ? "Add More" 
          : "Add to Cart"
      }
    </Button>
  );
}
