"use client";

import { useState } from "react";
import Image from "next/image";
// Removed heavy Button component - using simple buttons instead
import { Badge } from "@/components/ui/badge";
// Removed heavy Card components - using simple divs instead
// Removed heavy Tabs component - using simple state instead
import {
  Star,
  Heart,
  ShoppingCart,
  // Removed Share2, Shield, Truck, RotateCcw to reduce bundle size
} from "@/lib/icons";

interface ProductDetailProps {
  product: {
    id: number;
    name: string;
    brand: string;
    category: string;
    price: number;
    originalPrice?: number;
    images: string[];
    rating: number;
    reviews: number;
    badge?: string;
    inStock: boolean;
    stockCount: number;
    description: string;
    specifications: Array<{
      group: string;
      name: string;
      value: string;
    }>;
    features: string[];
    warranty: string;
    shipping: string;
  };
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const groupedSpecs = product.specifications.reduce((acc, spec) => {
    if (!acc[spec.group]) {
      acc[spec.group] = [];
    }
    acc[spec.group].push(spec);
    return acc;
  }, {} as Record<string, typeof product.specifications>);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Product Images */}
      <div className="space-y-4">
        {/* Main Image */}
        <div className="aspect-square overflow-hidden rounded-lg border">
          <Image
            src={product.images[selectedImage] || "/placeholder.svg"}
            alt={product.name}
            width={600}
            height={600}
            className="w-full h-full object-cover"
            priority={selectedImage === 0}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
          />
        </div>

        {/* Simplified Thumbnail Navigation */}
        <div className="flex gap-2 justify-center">
          {product.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                selectedImage === index
                  ? "bg-primary"
                  : "bg-muted hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline">{product.brand}</Badge>
            <Badge variant="secondary">{product.category}</Badge>
            {product.badge && <Badge>{product.badge}</Badge>}
          </div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
            </div>
            <span className="text-muted-foreground">
              ({product.reviews} reviews)
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {product.originalPrice && (
            <div className="text-sm text-green-600">
              Save {formatPrice(product.originalPrice - product.price)}(
              {Math.round(
                ((product.originalPrice - product.price) /
                  product.originalPrice) *
                  100
              )}
              % off)
            </div>
          )}
        </div>

        {/* Stock Status */}
        <div className="flex items-center gap-2">
          <div
            className={`h-3 w-3 rounded-full ${
              product.inStock ? "bg-green-500" : "bg-red-500"
            }`}
          />
          <span className={product.inStock ? "text-green-600" : "text-red-600"}>
            {product.inStock
              ? `In Stock (${product.stockCount} available)`
              : "Out of Stock"}
          </span>
        </div>

        {/* Quantity and Actions */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium">Quantity:</label>
            <div className="flex items-center border rounded-lg">
              <button
                className="px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-4 py-2 min-w-[3rem] text-center">
                {quantity}
              </span>
              <button
                className="px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
                onClick={() =>
                  setQuantity(Math.min(product.stockCount, quantity + 1))
                }
                disabled={quantity >= product.stockCount}
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 flex items-center justify-center gap-2"
              disabled={!product.inStock}
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </button>
            <button
              className="px-4 py-3 border rounded-lg hover:bg-muted"
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </button>
            <button className="px-4 py-3 border rounded-lg hover:bg-muted">
              Share
            </button>
          </div>
        </div>

        {/* Features - Lightweight */}
        <div className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">Key Features</h3>
          <ul className="space-y-2">
            {product.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Info - Simplified without icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-muted/50">
            <div className="font-medium text-sm">🛡️ Warranty</div>
            <div className="text-xs text-muted-foreground">
              {product.warranty}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <div className="font-medium text-sm">🚚 Shipping</div>
            <div className="text-xs text-muted-foreground">
              {product.shipping}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <div className="font-medium text-sm">↩️ Returns</div>
            <div className="text-xs text-muted-foreground">
              7-day return policy
            </div>
          </div>
        </div>
      </div>

      {/* Product Details - Simple Tabs (Lightweight) */}
      <div className="lg:col-span-2 mt-12">
        <div className="w-full">
          {/* Simple Tab Navigation */}
          <div className="flex border-b border-border">
            {["description", "specifications", "compatibility"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {activeTab === "description" && (
              <div className="border rounded-lg p-6">
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="space-y-6">
                {Object.entries(groupedSpecs).map(([group, specs]) => (
                  <div key={group} className="border rounded-lg p-4">
                    <h3 className="text-lg font-semibold mb-4">{group}</h3>
                    <div className="space-y-3">
                      {specs.map((spec, index) => (
                        <div
                          key={index}
                          className="flex justify-between py-2 border-b border-border/50 last:border-0"
                        >
                          <span className="font-medium">{spec.name}</span>
                          <span className="text-muted-foreground">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "compatibility" && (
              <div className="border rounded-lg p-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Compatible Components</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Motherboards</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• LGA1700 socket motherboards</li>
                        <li>• Intel Z790, Z690, B760, B660 chipsets</li>
                        <li>• DDR5 and DDR4 memory support</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Memory</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• DDR5-5600 (JEDEC standard)</li>
                        <li>• DDR4-3200 (JEDEC standard)</li>
                        <li>• Up to 128GB capacity</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
