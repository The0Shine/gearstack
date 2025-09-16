/**
 * Cart service for API interactions and business logic
 * Handles cart operations, persistence, and synchronization
 */

import type { Cart, CartItem, Product, ApiResponse } from "@/types";
import { API_CONFIG } from "@/constants";

/**
 * Cart Service Class
 */
export class CartService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_CONFIG.baseUrl;
  }

  /**
   * Calculate cart totals
   */
  calculateTotals(items: CartItem[]): {
    totalItems: number;
    totalAmount: number;
  } {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = items.reduce((sum, item) => {
      const price = this.parsePrice(
        typeof item.product.price === "string"
          ? item.product.price
          : item.product.price.toString()
      );
      return sum + price * item.quantity;
    }, 0);

    return { totalItems, totalAmount };
  }

  /**
   * Parse price string to number
   */
  private parsePrice(priceString: string): number {
    return parseFloat(priceString.replace(/[^0-9.-]+/g, ""));
  }

  /**
   * Validate cart item
   */
  validateCartItem(
    product: Product,
    quantity: number
  ): { isValid: boolean; error?: string } {
    if (quantity <= 0) {
      return { isValid: false, error: "Quantity must be greater than 0" };
    }

    if (!product.inStock) {
      return { isValid: false, error: "Product is out of stock" };
    }

    if (product.stockQuantity && quantity > product.stockQuantity) {
      return {
        isValid: false,
        error: `Only ${product.stockQuantity} items available`,
      };
    }

    return { isValid: true };
  }

  /**
   * Create cart item
   */
  createCartItem(product: Product, quantity: number): CartItem {
    return {
      id: `cart-item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      product,
      quantity,
      addedAt: new Date(),
    };
  }

  /**
   * Sync cart with server (for authenticated users)
   */
  async syncCart(cart: Cart, userId: string): Promise<ApiResponse<Cart>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userId}`, // In real app, use proper auth token
        },
        body: JSON.stringify(cart),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.cart,
        message: "Cart synced successfully",
      };
    } catch (error) {
      console.error("Error syncing cart:", error);
      return {
        success: false,
        data: cart, // Return original cart on error
        message: error instanceof Error ? error.message : "Failed to sync cart",
        error: {
          code: "SYNC_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Load cart from server
   */
  async loadCart(userId: string): Promise<ApiResponse<Cart>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userId}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.cart,
        message: "Cart loaded successfully",
      };
    } catch (error) {
      console.error("Error loading cart:", error);
      return {
        success: false,
        data: {} as Cart,
        message: error instanceof Error ? error.message : "Failed to load cart",
        error: {
          code: "LOAD_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Save cart to server
   */
  async saveCart(cart: Cart): Promise<ApiResponse<Cart>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cart.userId}`,
        },
        body: JSON.stringify(cart),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.cart,
        message: "Cart saved successfully",
      };
    } catch (error) {
      console.error("Error saving cart:", error);
      return {
        success: false,
        data: cart,
        message: error instanceof Error ? error.message : "Failed to save cart",
        error: {
          code: "SAVE_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Clear cart on server
   */
  async clearCart(userId: string): Promise<ApiResponse<boolean>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userId}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return {
        success: true,
        data: true,
        message: "Cart cleared successfully",
      };
    } catch (error) {
      console.error("Error clearing cart:", error);
      return {
        success: false,
        data: false,
        message:
          error instanceof Error ? error.message : "Failed to clear cart",
        error: {
          code: "CLEAR_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Apply discount code
   */
  async applyDiscount(
    cartId: string,
    discountCode: string
  ): Promise<ApiResponse<{ discount: number; newTotal: number }>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/${cartId}/discount`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ discountCode }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.discount,
        message: "Discount applied successfully",
      };
    } catch (error) {
      console.error("Error applying discount:", error);
      return {
        success: false,
        data: { discount: 0, newTotal: 0 },
        message:
          error instanceof Error ? error.message : "Failed to apply discount",
        error: {
          code: "DISCOUNT_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Estimate shipping cost
   */
  async estimateShipping(
    cart: Cart,
    address: { city: string; country: string }
  ): Promise<ApiResponse<{ cost: number; methods: string[] }>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/shipping-estimate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cart, address }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.shipping,
        message: "Shipping estimated successfully",
      };
    } catch (error) {
      console.error("Error estimating shipping:", error);
      return {
        success: false,
        data: { cost: 0, methods: [] },
        message:
          error instanceof Error
            ? error.message
            : "Failed to estimate shipping",
        error: {
          code: "SHIPPING_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Validate cart before checkout
   */
  async validateCart(
    cart: Cart
  ): Promise<ApiResponse<{ isValid: boolean; issues: string[] }>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/validate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cart),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.validation,
        message: "Cart validated successfully",
      };
    } catch (error) {
      console.error("Error validating cart:", error);
      return {
        success: false,
        data: { isValid: false, issues: ["Validation failed"] },
        message:
          error instanceof Error ? error.message : "Failed to validate cart",
        error: {
          code: "VALIDATION_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }
}

// Export singleton instance
export const cartService = new CartService();
