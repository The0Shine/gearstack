/**
 * Application constants for GearStack
 */

import {
  Cpu,
  Monitor,
  Gamepad2,
  Wrench,
  HardDrive,
  Zap,
  Box,
  Fan,
} from "lucide-react";
import type { ProductCategory, PCComponentType } from "@/types";

/**
 * Application metadata
 */
export const APP_CONFIG = {
  name: "GearStack",
  description:
    "Your ultimate destination for PC components, electronics, and custom PC builds",
  version: "1.0.0",
  author: "GearStack Team",
  url: "https://gearstack.com",
} as const;

/**
 * API Configuration
 */
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api",
  timeout: 10000,
  retryAttempts: 3,
} as const;

/**
 * Product categories with icons and metadata
 */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "processors",
    name: "Processors",
    description: "Latest CPUs from Intel and AMD",
    icon: Cpu,
    href: "/categories/processors",
    count: "500+ products",
  },
  {
    id: "graphics-cards",
    name: "Graphics Cards",
    description: "High-performance GPUs for gaming",
    icon: Monitor,
    href: "/categories/graphics-cards",
    count: "300+ products",
  },
  {
    id: "gaming",
    name: "Gaming Gear",
    description: "Keyboards, mice, and accessories",
    icon: Gamepad2,
    href: "/categories/gaming",
    count: "800+ products",
  },
  {
    id: "pc-builder",
    name: "PC Builder",
    description: "Build your dream PC with our tool",
    icon: Wrench,
    href: "/pc-builder",
    count: "Unlimited builds",
  },
];

/**
 * PC Component types with metadata
 */
export const PC_COMPONENT_TYPES: Record<
  PCComponentType,
  {
    name: string;
    icon: string;
    description: string;
    required: boolean;
  }
> = {
  cpu: {
    name: "Processor (CPU)",
    icon: "Cpu",
    description: "The brain of your computer",
    required: true,
  },
  gpu: {
    name: "Graphics Card (GPU)",
    icon: "Monitor",
    description: "For gaming and graphics processing",
    required: false,
  },
  motherboard: {
    name: "Motherboard",
    icon: "Box",
    description: "Connects all components together",
    required: true,
  },
  ram: {
    name: "Memory (RAM)",
    icon: "HardDrive",
    description: "System memory for multitasking",
    required: true,
  },
  storage: {
    name: "Storage",
    icon: "HardDrive",
    description: "SSD or HDD for data storage",
    required: true,
  },
  psu: {
    name: "Power Supply (PSU)",
    icon: "Zap",
    description: "Powers all your components",
    required: true,
  },
  case: {
    name: "PC Case",
    icon: "Box",
    description: "Houses and protects components",
    required: true,
  },
  cooling: {
    name: "Cooling",
    icon: "Fan",
    description: "Keeps your system cool",
    required: false,
  },
  monitor: {
    name: "Monitor",
    icon: "Monitor",
    description: "Display for your PC",
    required: false,
  },
  keyboard: {
    name: "Keyboard",
    icon: "Gamepad2",
    description: "Input device for typing",
    required: false,
  },
  mouse: {
    name: "Mouse",
    icon: "Gamepad2",
    description: "Pointing device",
    required: false,
  },
};

/**
 * Navigation menu items
 */
export const NAVIGATION_ITEMS = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "products",
    label: "Products",
    href: "/products",
  },
  {
    id: "pc-builder",
    label: "PC Builder",
    href: "/pc-builder",
  },
  {
    id: "categories",
    label: "Categories",
    href: "/categories",
    children: PRODUCT_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.name,
      href: cat.href,
    })),
  },
] as const;

/**
 * User roles and permissions
 */
export const USER_ROLES = {
  customer: {
    name: "Customer",
    permissions: ["view_products", "create_orders", "manage_profile"],
  },
  seller: {
    name: "Seller",
    permissions: [
      "view_products",
      "create_orders",
      "manage_profile",
      "manage_products",
      "view_sales",
    ],
  },
  admin: {
    name: "Administrator",
    permissions: ["*"], // All permissions
  },
  moderator: {
    name: "Moderator",
    permissions: ["view_products", "manage_reviews", "moderate_content"],
  },
} as const;

/**
 * Order and payment statuses
 */
export const ORDER_STATUSES = {
  pending: { label: "Pending", color: "yellow" },
  confirmed: { label: "Confirmed", color: "blue" },
  processing: { label: "Processing", color: "orange" },
  shipped: { label: "Shipped", color: "purple" },
  delivered: { label: "Delivered", color: "green" },
  cancelled: { label: "Cancelled", color: "red" },
  refunded: { label: "Refunded", color: "gray" },
  returned: { label: "Returned", color: "gray" },
} as const;

export const PAYMENT_STATUSES = {
  pending: { label: "Pending", color: "yellow" },
  processing: { label: "Processing", color: "blue" },
  completed: { label: "Completed", color: "green" },
  failed: { label: "Failed", color: "red" },
  cancelled: { label: "Cancelled", color: "gray" },
  refunded: { label: "Refunded", color: "orange" },
  partially_refunded: { label: "Partially Refunded", color: "orange" },
} as const;

/**
 * Form validation rules
 */
export const VALIDATION_RULES = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
  password: {
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    message:
      "Password must be at least 8 characters with uppercase, lowercase, number, and special character",
  },
  phone: {
    pattern: /^(\+84|0)[3-9]\d{8}$/,
    message: "Please enter a valid Vietnamese phone number",
  },
  postalCode: {
    pattern: /^\d{5,6}$/,
    message: "Please enter a valid postal code",
  },
} as const;

/**
 * File upload limits
 */
export const FILE_UPLOAD_LIMITS = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  maxFiles: 10,
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
} as const;

/**
 * Cache durations (in seconds)
 */
export const CACHE_DURATIONS = {
  products: 300, // 5 minutes
  categories: 3600, // 1 hour
  user: 900, // 15 minutes
  cart: 60, // 1 minute
} as const;

/**
 * Feature flags
 */
export const FEATURE_FLAGS = {
  enablePCBuilder: true,
  enableReviews: true,
  enableWishlist: true,
  enableChat: false,
  enableNotifications: true,
  enableAnalytics: true,
} as const;

/**
 * Theme configuration
 */
export const THEME_CONFIG = {
  defaultMode: "system" as const,
  availableModes: ["light", "dark", "system"] as const,
  colorSchemes: ["blue", "green", "purple", "orange", "red"] as const,
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  generic: "Something went wrong. Please try again.",
  network: "Network error. Please check your connection.",
  unauthorized: "You are not authorized to perform this action.",
  notFound: "The requested resource was not found.",
  validation: "Please check your input and try again.",
  server: "Server error. Please try again later.",
} as const;
