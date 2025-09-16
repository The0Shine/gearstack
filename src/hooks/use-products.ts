/**
 * Custom hook for product management
 * Handles product fetching, filtering, and search functionality
 */

"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import type {
  Product,
  ProductCategory,
  PaginationParams,
  ApiResponse,
} from "@/types";
import { Cpu } from "lucide-react";

interface UseProductsOptions {
  category?: string;
  search?: string;
  sortBy?: "name" | "price" | "rating" | "newest";
  sortOrder?: "asc" | "desc";
  pagination?: PaginationParams;
}

interface UseProductsReturn {
  products: Product[];
  categories: ProductCategory[];
  isLoading: boolean;
  error: string | null;
  totalCount: number;
  hasMore: boolean;
  searchProducts: (query: string) => void;
  filterByCategory: (categoryId: string) => void;
  sortProducts: (sortBy: string, order: "asc" | "desc") => void;
  loadMore: () => void;
  refresh: () => void;
}

/**
 * Mock product data - In real app, this would come from API
 */
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Intel Core i7-13700K",
    price: "12,500,000",
    originalPrice: "13,200,000",
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    category: {
      id: "processors",
      name: "Processors",
      href: "/categories/processors",
      icon: Cpu,
    },
    inStock: true,
    brand: "Intel",
    stockQuantity: 15,
    specifications: [
      { name: "Cores", value: "16", unit: "cores" },
      { name: "Threads", value: "24", unit: "threads" },
      { name: "Base Clock", value: "3.4", unit: "GHz" },
      { name: "Boost Clock", value: "5.4", unit: "GHz" },
    ],
    features: [
      "Intel Turbo Boost Technology 2.0",
      "Intel Hyper-Threading Technology",
      "Intel UHD Graphics 770",
      "DDR5-5600 Support",
    ],
  },
  {
    id: 2,
    name: "NVIDIA GeForce RTX 4070",
    price: "18,500,000",
    image: "/placeholder.svg",
    rating: 4.9,
    reviews: 89,
    badge: "New",
    category: {
      id: "graphics-cards",
      name: "Graphics Cards",
      href: "/categories/graphics-cards",
      icon: Cpu,
    },
    inStock: true,
    brand: "NVIDIA",
    stockQuantity: 8,
    specifications: [
      { name: "Memory", value: "12", unit: "GB GDDR6X" },
      { name: "Base Clock", value: "1920", unit: "MHz" },
      { name: "Boost Clock", value: "2475", unit: "MHz" },
      { name: "Memory Speed", value: "21", unit: "Gbps" },
    ],
    features: [
      "NVIDIA Ada Lovelace Architecture",
      "3rd Gen RT Cores",
      "4th Gen Tensor Cores",
      "DLSS 3 Support",
    ],
  },
  {
    id: 3,
    name: "AMD Ryzen 7 7700X",
    price: "10,800,000",
    image: "/placeholder.svg",
    rating: 4.7,
    reviews: 156,
    badge: "Hot Deal",
    category: {
      id: "processors",
      name: "Processors",
      href: "/categories/processors",
      icon: Cpu,
    },
    inStock: true,
    brand: "AMD",
    stockQuantity: 22,
    specifications: [
      { name: "Cores", value: "8", unit: "cores" },
      { name: "Threads", value: "16", unit: "threads" },
      { name: "Base Clock", value: "4.5", unit: "GHz" },
      { name: "Boost Clock", value: "5.4", unit: "GHz" },
    ],
    features: [
      "AMD Zen 4 Architecture",
      "5nm Process Technology",
      "DDR5 Support",
      "PCIe 5.0 Support",
    ],
  },
];

/**
 * Custom hook for product management
 */
export function useProducts(
  options: UseProductsOptions = {}
): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(options.search || "");
  const [selectedCategory, setSelectedCategory] = useState(
    options.category || ""
  );
  const [sortBy, setSortBy] = useState(options.sortBy || "name");
  const [sortOrder, setSortOrder] = useState(options.sortOrder || "asc");

  /**
   * Simulate API call to fetch products
   */
  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      setProducts(mockProducts);

      // Extract unique categories
      const uniqueCategories = Array.from(
        new Map(mockProducts.map((p) => [p.category.id, p.category])).values()
      );
      setCategories(uniqueCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch products");
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Filter and sort products based on current options
   */
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category.id === selectedCategory
      );
    }

    // Sort products
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "price":
          const priceA =
            typeof a.price === "string"
              ? parseFloat(a.price.replace(/[^0-9.-]+/g, ""))
              : a.price;
          const priceB =
            typeof b.price === "string"
              ? parseFloat(b.price.replace(/[^0-9.-]+/g, ""))
              : b.price;
          comparison = priceA - priceB;
          break;
        case "rating":
          comparison = a.rating - b.rating;
          break;
        case "newest":
          comparison = (a.id as number) - (b.id as number);
          break;
        default:
          comparison = 0;
      }

      return sortOrder === "desc" ? -comparison : comparison;
    });

    return filtered;
  }, [products, searchQuery, selectedCategory, sortBy, sortOrder]);

  /**
   * Search products
   */
  const searchProducts = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  /**
   * Filter by category
   */
  const filterByCategory = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
  }, []);

  /**
   * Sort products
   */
  const sortProducts = useCallback(
    (newSortBy: string, order: "asc" | "desc") => {
      setSortBy(newSortBy as any);
      setSortOrder(order);
    },
    []
  );

  /**
   * Load more products (for pagination)
   */
  const loadMore = useCallback(() => {
    // In real app, this would fetch more products from API
    console.log("Loading more products...");
  }, []);

  /**
   * Refresh products
   */
  const refresh = useCallback(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products: filteredAndSortedProducts,
    categories,
    isLoading,
    error,
    totalCount: filteredAndSortedProducts.length,
    hasMore: false, // In real app, this would be based on pagination
    searchProducts,
    filterByCategory,
    sortProducts,
    loadMore,
    refresh,
  };
}
