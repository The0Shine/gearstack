/**
 * Custom hook for cart management
 * Handles cart state, adding/removing items, and persistence
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import type { Cart, CartItem, Product } from "@/types";

const CART_STORAGE_KEY = "gearstack-cart";

/**
 * Initial cart state
 */
const initialCart: Cart = {
  id: "local-cart",
  userId: undefined,
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  discount: 0,
  total: 0,
  appliedCoupons: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

/**
 * Custom hook for cart management
 */
export function useCart() {
  const [cart, setCart] = useState<Cart>(initialCart);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCart({
          ...parsedCart,
          createdAt: new Date(parsedCart.createdAt),
          updatedAt: new Date(parsedCart.updatedAt),
        });
      }
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      } catch (error) {
        console.error("Error saving cart to localStorage:", error);
      }
    }
  }, [cart, isLoading]);

  /**
   * Calculate cart totals
   */
  const calculateTotals = useCallback((items: CartItem[]) => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = items.reduce((sum, item) => {
      const price =
        typeof item.product.price === "string"
          ? parseFloat(item.product.price.replace(/[^0-9.-]+/g, ""))
          : item.product.price;
      return sum + price * item.quantity;
    }, 0);

    return { totalItems, totalAmount };
  }, []);

  /**
   * Add item to cart
   */
  const addItem = useCallback(
    (product: Product, quantity: number = 1) => {
      setCart((prevCart) => {
        const existingItemIndex = prevCart.items.findIndex(
          (item) => item.product.id === product.id
        );

        let newItems: CartItem[];

        if (existingItemIndex >= 0) {
          // Update existing item
          newItems = prevCart.items.map((item, index) =>
            index === existingItemIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          // Add new item
          const newItem: CartItem = {
            id: `cart-item-${Date.now()}`,
            product,
            quantity,
            addedAt: new Date(),
          };
          newItems = [...prevCart.items, newItem];
        }

        const { totalItems, totalAmount } = calculateTotals(newItems);

        return {
          ...prevCart,
          items: newItems,
          totalItems,
          totalAmount,
          updatedAt: new Date(),
        };
      });
    },
    [calculateTotals]
  );

  /**
   * Remove item from cart
   */
  const removeItem = useCallback(
    (productId: string | number) => {
      setCart((prevCart) => {
        const newItems = prevCart.items.filter(
          (item) => item.product.id !== productId
        );
        const { totalItems, totalAmount } = calculateTotals(newItems);

        return {
          ...prevCart,
          items: newItems,
          totalItems,
          totalAmount,
          updatedAt: new Date(),
        };
      });
    },
    [calculateTotals]
  );

  /**
   * Update item quantity
   */
  const updateQuantity = useCallback(
    (productId: string | number, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }

      setCart((prevCart) => {
        const newItems = prevCart.items.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        );
        const { totalItems, totalAmount } = calculateTotals(newItems);

        return {
          ...prevCart,
          items: newItems,
          totalItems,
          totalAmount,
          updatedAt: new Date(),
        };
      });
    },
    [calculateTotals, removeItem]
  );

  /**
   * Clear cart
   */
  const clearCart = useCallback(() => {
    setCart({
      ...initialCart,
      id: cart.id,
      updatedAt: new Date(),
    });
  }, [cart.id]);

  /**
   * Get item by product ID
   */
  const getItem = useCallback(
    (productId: string | number) => {
      return cart.items.find((item) => item.product.id === productId);
    },
    [cart.items]
  );

  /**
   * Check if product is in cart
   */
  const isInCart = useCallback(
    (productId: string | number) => {
      return cart.items.some((item) => item.product.id === productId);
    },
    [cart.items]
  );

  return {
    cart,
    isLoading,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItem,
    isInCart,
  };
}
