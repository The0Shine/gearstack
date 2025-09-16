/**
 * Product service for API interactions
 * Handles all product-related API calls and data transformations
 */

import type {
  Product,
  ProductCategory,
  ApiResponse,
  PaginationParams,
} from "@/types";
import { API_CONFIG } from "@/constants";

export interface ProductFilters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  rating?: number;
  search?: string;
}

export interface ProductSortOptions {
  sortBy: "name" | "price" | "rating" | "newest" | "popularity";
  sortOrder: "asc" | "desc";
}

/**
 * Product Service Class
 */
export class ProductService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_CONFIG.baseUrl;
  }

  /**
   * Fetch products with filters and pagination
   */
  async getProducts(
    filters: ProductFilters = {},
    sort: ProductSortOptions = { sortBy: "name", sortOrder: "asc" },
    pagination: PaginationParams = { page: 1, limit: 20 }
  ): Promise<ApiResponse<Product[]>> {
    try {
      const queryParams = new URLSearchParams({
        page: (pagination.page || 1).toString(),
        limit: (pagination.limit || 10).toString(),
        sortBy: sort.sortBy,
        sortOrder: sort.sortOrder,
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value !== undefined)
        ),
      });

      const response = await fetch(`${this.baseUrl}/products?${queryParams}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.products || [],
        message: "Products fetched successfully",
        meta: data.pagination,
      };
    } catch (error) {
      console.error("Error fetching products:", error);
      return {
        success: false,
        data: [],
        message:
          error instanceof Error ? error.message : "Failed to fetch products",
        error: {
          code: "FETCH_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Fetch single product by ID
   */
  async getProduct(id: string | number): Promise<ApiResponse<Product>> {
    try {
      const response = await fetch(`${this.baseUrl}/products/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.product,
        message: "Product fetched successfully",
      };
    } catch (error) {
      console.error("Error fetching product:", error);
      return {
        success: false,
        data: {} as Product,
        message:
          error instanceof Error ? error.message : "Failed to fetch product",
        error: {
          code: "PRODUCT_NOT_FOUND",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Search products
   */
  async searchProducts(
    query: string,
    filters: ProductFilters = {},
    pagination: PaginationParams = { page: 1, limit: 20 }
  ): Promise<ApiResponse<Product[]>> {
    return this.getProducts(
      { ...filters, search: query },
      { sortBy: "popularity", sortOrder: "desc" },
      pagination
    );
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts(
    limit: number = 6
  ): Promise<ApiResponse<Product[]>> {
    try {
      const response = await fetch(
        `${this.baseUrl}/products/featured?limit=${limit}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.products || [],
        message: "Featured products fetched successfully",
      };
    } catch (error) {
      console.error("Error fetching featured products:", error);
      return {
        success: false,
        data: [],
        message:
          error instanceof Error
            ? error.message
            : "Failed to fetch featured products",
        error: {
          code: "FEATURED_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(
    categoryId: string,
    pagination: PaginationParams = { page: 1, limit: 20 }
  ): Promise<ApiResponse<Product[]>> {
    return this.getProducts(
      { category: categoryId },
      { sortBy: "popularity", sortOrder: "desc" },
      pagination
    );
  }

  /**
   * Get product categories
   */
  async getCategories(): Promise<ApiResponse<ProductCategory[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/categories`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.categories || [],
        message: "Categories fetched successfully",
      };
    } catch (error) {
      console.error("Error fetching categories:", error);
      return {
        success: false,
        data: [],
        message:
          error instanceof Error ? error.message : "Failed to fetch categories",
        error: {
          code: "CATEGORIES_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Get product recommendations
   */
  async getRecommendations(
    productId: string | number,
    limit: number = 4
  ): Promise<ApiResponse<Product[]>> {
    try {
      const response = await fetch(
        `${this.baseUrl}/products/${productId}/recommendations?limit=${limit}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.recommendations || [],
        message: "Recommendations fetched successfully",
      };
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      return {
        success: false,
        data: [],
        message:
          error instanceof Error
            ? error.message
            : "Failed to fetch recommendations",
        error: {
          code: "RECOMMENDATIONS_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }

  /**
   * Check product availability
   */
  async checkAvailability(
    productId: string | number
  ): Promise<ApiResponse<{ inStock: boolean; quantity: number }>> {
    try {
      const response = await fetch(
        `${this.baseUrl}/products/${productId}/availability`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data.availability,
        message: "Availability checked successfully",
      };
    } catch (error) {
      console.error("Error checking availability:", error);
      return {
        success: false,
        data: { inStock: false, quantity: 0 },
        message:
          error instanceof Error
            ? error.message
            : "Failed to check availability",
        error: {
          code: "AVAILABILITY_ERROR",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      };
    }
  }
}

// Export singleton instance
export const productService = new ProductService();
