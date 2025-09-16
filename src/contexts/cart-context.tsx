"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  category: string;
  inStock: boolean;
  maxQuantity: number;
}

interface CartState {
  items: CartItem[];
  isLoading: boolean;
}

type CartAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] };

const initialState: CartState = {
  items: [],
  isLoading: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };

    case "ADD_ITEM": {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  quantity: Math.min(
                    item.quantity + action.payload.quantity,
                    item.maxQuantity
                  ),
                }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                quantity: Math.min(
                  Math.max(1, action.payload.quantity),
                  item.maxQuantity
                ),
              }
            : item
        ),
      };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      };

    case "LOAD_CART":
      return {
        ...state,
        items: action.payload,
        isLoading: false,
      };

    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: number;
  getTotalPrice: number;
  isInCart: (id: number) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { toast } = useToast();

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      // Clear old cart data and load fresh demo data
      localStorage.removeItem("gearstack-cart");
      // Load demo items with placeholder images
      const demoItems: CartItem[] = [
        {
          id: 1,
          name: "ASUS ROG Strix RTX 4080",
          price: 28500000,
          originalPrice: 30000000,
          quantity: 1,
          image: "/placeholder.svg",
          category: "Graphics Cards",
          inStock: true,
          maxQuantity: 5,
        },
        {
          id: 2,
          name: "Intel Core i7-13700K",
          price: 9200000,
          quantity: 1,
          image: "/placeholder.svg",
          category: "Processors",
          inStock: true,
          maxQuantity: 3,
        },
      ];
      dispatch({ type: "LOAD_CART", payload: demoItems });
    } catch (error) {
      console.error("Error loading cart:", error);
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  // Debounced save to localStorage to prevent excessive writes
  useEffect(() => {
    if (!state.isLoading) {
      const timeoutId = setTimeout(() => {
        localStorage.setItem("gearstack-cart", JSON.stringify(state.items));
      }, 300); // 300ms debounce

      return () => clearTimeout(timeoutId);
    }
  }, [state.items, state.isLoading]);

  const addItem = useCallback(
    (item: CartItem) => {
      dispatch({ type: "ADD_ITEM", payload: item });
      toast({
        title: "Added to cart",
        description: `${item.name} has been added to your cart.`,
      });
    },
    [toast]
  );

  const removeItem = useCallback(
    (id: number) => {
      dispatch({ type: "REMOVE_ITEM", payload: id });
      toast({
        title: "Item removed",
        description: "Item has been removed from your cart.",
      });
    },
    [toast]
  );

  const updateQuantity = useCallback((id: number, quantity: number) => {
    if (quantity < 1) return;
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    });
  }, [toast]);

  const getTotalItems = useMemo(() => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  }, [state.items]);

  const getTotalPrice = useMemo(() => {
    return state.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [state.items]);

  const isInCart = useCallback(
    (id: number) => {
      return state.items.some((item) => item.id === id);
    },
    [state.items]
  );

  const value: CartContextType = useMemo(
    () => ({
      state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
      isInCart,
    }),
    [
      state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
      isInCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return context;
}

export default CartContext;
