/**
 * Product-related TypeScript interfaces and types for GearStack
 */

export interface Product {
  id: string | number;
  name: string;
  description?: string;
  price: string | number;
  originalPrice?: string | number;
  image: string;
  images?: string[];
  rating: number;
  reviews: number;
  badge?: ProductBadge;
  category: ProductCategory;
  brand?: string;
  inStock: boolean;
  stockQuantity?: number;
  specifications?: ProductSpecification[];
  features?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductSpecification {
  name: string;
  value: string;
  unit?: string;
}

export interface ProductCategory {
  id: string | number;
  name: string;
  description?: string;
  icon: React.ComponentType<any>;
  href: string;
  count?: string;
  parentId?: string | number;
  children?: ProductCategory[];
}

export interface ProductReview {
  id: string | number;
  userId: string | number;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  comment: string;
  helpful: number;
  verified: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export interface ProductFilter {
  category?: string[];
  brand?: string[];
  priceRange?: {
    min: number;
    max: number;
  };
  rating?: number;
  inStock?: boolean;
  features?: string[];
}

export interface ProductSort {
  field: "name" | "price" | "rating" | "reviews" | "createdAt";
  direction: "asc" | "desc";
}

export type ProductBadge =
  | "Best Seller"
  | "New"
  | "Hot Deal"
  | "Limited"
  | "Sale"
  | "Featured"
  | "Out of Stock";

export type ProductStatus = "active" | "inactive" | "draft" | "archived";

/**
 * Product search and pagination types
 */
export interface ProductSearchParams {
  query?: string;
  category?: string;
  filters?: ProductFilter;
  sort?: ProductSort;
  page?: number;
  limit?: number;
}

export interface ProductSearchResult {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * PC Builder specific types
 */
export interface PCComponent extends Product {
  componentType: PCComponentType;
  compatibility: CompatibilityInfo;
  powerConsumption?: number;
  dimensions?: ComponentDimensions;
}

export type PCComponentType =
  | "cpu"
  | "gpu"
  | "motherboard"
  | "ram"
  | "storage"
  | "psu"
  | "case"
  | "cooling"
  | "monitor"
  | "keyboard"
  | "mouse";

export interface CompatibilityInfo {
  socket?: string;
  chipset?: string[];
  memoryType?: string;
  formFactor?: string;
  requiredPower?: number;
  maxPower?: number;
}

export interface ComponentDimensions {
  length?: number;
  width?: number;
  height?: number;
  unit: "mm" | "cm" | "inch";
}

export interface PCBuild {
  id: string;
  name: string;
  description?: string;
  components: {
    [key in PCComponentType]?: PCComponent;
  };
  totalPrice: number;
  estimatedPerformance?: PerformanceEstimate;
  compatibilityIssues?: string[];
  createdAt: Date;
  updatedAt?: Date;
  isPublic: boolean;
  userId?: string;
}

export interface PerformanceEstimate {
  gaming: "Low" | "Medium" | "High" | "Ultra";
  productivity: "Basic" | "Good" | "Excellent" | "Professional";
  overallScore: number;
}
