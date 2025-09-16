/**
 * Shopping cart and order-related TypeScript interfaces and types for GearStack
 */

import { Product, PCBuild } from './product';
import { Address, User } from './user';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
  customizations?: ProductCustomization[];
  addedAt: Date;
  updatedAt?: Date;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  priceModifier: number; // positive or negative price change
  stockQuantity: number;
}

export interface ProductCustomization {
  id: string;
  name: string;
  value: string;
  price: number;
}

export interface Cart {
  id: string;
  userId?: string; // undefined for guest carts
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  appliedCoupons: AppliedCoupon[];
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date; // for guest carts
}

export interface AppliedCoupon {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed' | 'shipping';
  appliedAt: Date;
}

/**
 * Order related types
 */
export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user: Pick<User, 'id' | 'email' | 'firstName' | 'lastName'>;
  items: OrderItem[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingStatus: ShippingStatus;
  
  // Pricing
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  
  // Addresses
  shippingAddress: Address;
  billingAddress: Address;
  
  // Payment
  paymentMethod: PaymentMethod;
  paymentDetails?: PaymentDetails;
  
  // Shipping
  shippingMethod: ShippingMethod;
  trackingNumber?: string;
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  
  // Metadata
  notes?: string;
  appliedCoupons: AppliedCoupon[];
  createdAt: Date;
  updatedAt: Date;
  cancelledAt?: Date;
  refundedAt?: Date;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedVariant?: ProductVariant;
  customizations?: ProductCustomization[];
  status: OrderItemStatus;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled' 
  | 'refunded'
  | 'returned';

export type PaymentStatus = 
  | 'pending' 
  | 'processing' 
  | 'completed' 
  | 'failed' 
  | 'cancelled' 
  | 'refunded'
  | 'partially_refunded';

export type ShippingStatus = 
  | 'pending' 
  | 'preparing' 
  | 'shipped' 
  | 'in_transit' 
  | 'out_for_delivery' 
  | 'delivered' 
  | 'failed_delivery'
  | 'returned';

export type OrderItemStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled' 
  | 'returned';

/**
 * Payment related types
 */
export interface PaymentMethod {
  id: string;
  type: PaymentType;
  provider: PaymentProvider;
  displayName: string;
  isDefault: boolean;
  details: PaymentMethodDetails;
  createdAt: Date;
  expiresAt?: Date;
}

export type PaymentType = 
  | 'credit_card' 
  | 'debit_card' 
  | 'bank_transfer' 
  | 'digital_wallet' 
  | 'crypto' 
  | 'cash_on_delivery';

export type PaymentProvider = 
  | 'stripe' 
  | 'paypal' 
  | 'vnpay' 
  | 'momo' 
  | 'zalopay' 
  | 'bank_transfer'
  | 'cash';

export interface PaymentMethodDetails {
  // Credit/Debit Card
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  
  // Bank Transfer
  bankName?: string;
  accountNumber?: string;
  
  // Digital Wallet
  walletProvider?: string;
  walletId?: string;
}

export interface PaymentDetails {
  transactionId: string;
  provider: PaymentProvider;
  method: PaymentType;
  amount: number;
  currency: string;
  status: PaymentStatus;
  processedAt?: Date;
  failureReason?: string;
}

/**
 * Shipping related types
 */
export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  provider: ShippingProvider;
  cost: number;
  estimatedDays: number;
  trackingAvailable: boolean;
  insuranceIncluded: boolean;
}

export type ShippingProvider = 
  | 'ghn' 
  | 'viettel_post' 
  | 'vnpost' 
  | 'j&t' 
  | 'shopee_express' 
  | 'grab_express'
  | 'self_pickup';

/**
 * Wishlist and saved items
 */
export interface WishlistItem {
  id: string;
  userId: string;
  product: Product;
  addedAt: Date;
  priceWhenAdded: number;
  notifyOnSale: boolean;
  notifyOnRestock: boolean;
}

export interface SavedBuild {
  id: string;
  userId: string;
  build: PCBuild;
  name: string;
  description?: string;
  isPublic: boolean;
  tags: string[];
  likes: number;
  views: number;
  createdAt: Date;
  updatedAt?: Date;
}
