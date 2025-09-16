/**
 * User-related TypeScript interfaces and types for GearStack
 */

export interface User {
  id: string;
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: Date;
  role: UserRole;
  status: UserStatus;
  preferences: UserPreferences;
  addresses: Address[];
  createdAt: Date;
  updatedAt?: Date;
  lastLoginAt?: Date;
  emailVerified: boolean;
  phoneVerified: boolean;
}

export type UserRole = 'customer' | 'seller' | 'admin' | 'moderator';

export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  currency: string;
  notifications: NotificationSettings;
  privacy: PrivacySettings;
}

export interface NotificationSettings {
  email: {
    orderUpdates: boolean;
    promotions: boolean;
    newsletter: boolean;
    priceAlerts: boolean;
  };
  push: {
    orderUpdates: boolean;
    promotions: boolean;
    priceAlerts: boolean;
  };
  sms: {
    orderUpdates: boolean;
    securityAlerts: boolean;
  };
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'friends';
  showEmail: boolean;
  showPhone: boolean;
  allowDataCollection: boolean;
  allowMarketing: boolean;
}

export interface Address {
  id: string;
  type: AddressType;
  firstName: string;
  lastName: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export type AddressType = 'billing' | 'shipping' | 'both';

/**
 * Authentication related types
 */
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  acceptTerms: boolean;
  subscribeNewsletter?: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
  expiresAt: Date;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordReset {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

/**
 * User profile and account management
 */
export interface ProfileUpdateData {
  firstName?: string;
  lastName?: string;
  username?: string;
  phone?: string;
  dateOfBirth?: Date;
  avatar?: File | string;
}

export interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UserStats {
  totalOrders: number;
  totalSpent: number;
  wishlistItems: number;
  reviewsWritten: number;
  buildsCreated: number;
  joinedDate: Date;
  loyaltyPoints?: number;
  membershipTier?: MembershipTier;
}

export type MembershipTier = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

/**
 * Seller specific types
 */
export interface SellerProfile extends User {
  businessName: string;
  businessType: BusinessType;
  taxId?: string;
  businessAddress: Address;
  bankAccount?: BankAccount;
  sellerStats: SellerStats;
  verificationStatus: VerificationStatus;
  commission: number;
}

export type BusinessType = 'individual' | 'company' | 'partnership' | 'corporation';

export type VerificationStatus = 'pending' | 'verified' | 'rejected' | 'suspended';

export interface BankAccount {
  accountName: string;
  accountNumber: string;
  bankName: string;
  routingNumber?: string;
  swiftCode?: string;
}

export interface SellerStats {
  totalProducts: number;
  totalSales: number;
  totalRevenue: number;
  averageRating: number;
  totalReviews: number;
  responseTime: number; // in hours
  fulfillmentRate: number; // percentage
}
