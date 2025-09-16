"use client";

import React, { useState, memo, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
// Optimize icon imports - only import what we need
import { Star, Heart, ShoppingCart, Eye } from "lucide-react";

// Use a simple icon for compare to reduce bundle size
const Compare = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    />
  </svg>
);
import Link from "next/link";

/**
 * Memoized Product Card Component
 * Optimized for performance with React.memo
 */
const ProductCard = memo(({ product }: { product: any }) => {
  const formatPrice = useCallback((price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  }, []);

  const handleAddToCart = useCallback(() => {
    // Add to cart logic
    console.log("Adding to cart:", product.id);
  }, [product.id]);

  const badgeVariant = useMemo(() => {
    return product.badge === "Hot Deal" ? "destructive" : "default";
  }, [product.badge]);

  return (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardHeader className="p-4">
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.badge && (
              <Badge variant={badgeVariant}>{product.badge}</Badge>
            )}
            {!product.inStock && (
              <Badge variant="secondary">Out of Stock</Badge>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Eye className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Compare className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            ({product.reviews})
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-0">
        {/* Brand and Category */}
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-xs">
            {product.brand}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {product.category}
          </span>
        </div>

        {/* Product Name */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Key Specs */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.specs.slice(0, 3).map((spec: string, index: number) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {spec}
            </Badge>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          className="w-full"
          disabled={!product.inStock}
          variant={product.inStock ? "default" : "secondary"}
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </Button>
      </CardContent>
    </Card>
  );
});

ProductCard.displayName = "ProductCard";

// Mock product data - in real app this would come from API/database
const mockProducts = [
  {
    id: 1,
    name: "Intel Core i7-13700K",
    slug: "intel-core-i7-13700k",
    brand: "Intel",
    category: "Processors",
    price: 12500000,
    originalPrice: 13200000,
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    inStock: true,
    specs: ["16 cores", "24 threads", "5.4GHz boost"],
  },
  {
    id: 2,
    name: "NVIDIA GeForce RTX 4070",
    slug: "nvidia-rtx-4070",
    brand: "NVIDIA",
    category: "Graphics Cards",
    price: 18500000,
    image: "/placeholder.svg",
    rating: 4.9,
    reviews: 89,
    badge: "New",
    inStock: true,
    specs: ["12GB GDDR6X", "Ray Tracing", "DLSS 3.0"],
  },
  {
    id: 3,
    name: "AMD Ryzen 7 7700X",
    slug: "amd-ryzen-7-7700x",
    brand: "AMD",
    category: "Processors",
    price: 10800000,
    image: "/placeholder.svg",
    rating: 4.7,
    reviews: 156,
    badge: "Hot Deal",
    inStock: true,
    specs: ["8 cores", "16 threads", "5.4GHz boost"],
  },
  {
    id: 4,
    name: "ASUS ROG Strix B650E-E",
    slug: "asus-rog-strix-b650e-e",
    brand: "ASUS",
    category: "Motherboards",
    price: 8500000,
    image: "/placeholder.svg",
    rating: 4.6,
    reviews: 78,
    inStock: true,
    specs: ["AM5 Socket", "DDR5", "PCIe 5.0"],
  },
  {
    id: 5,
    name: "Corsair Vengeance DDR5-5600",
    slug: "corsair-vengeance-ddr5-5600",
    brand: "Corsair",
    category: "Memory",
    price: 3200000,
    image: "/placeholder.svg",
    rating: 4.5,
    reviews: 203,
    inStock: false,
    specs: ["32GB Kit", "5600MHz", "RGB"],
  },
  {
    id: 6,
    name: "Samsung 980 PRO 2TB",
    slug: "samsung-980-pro-2tb",
    brand: "Samsung",
    category: "Storage",
    price: 4800000,
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 445,
    badge: "Popular",
    inStock: true,
    specs: ["2TB NVMe", "7000MB/s", "PCIe 4.0"],
  },
];

/**
 * Optimized Product Grid Component
 * Uses React.memo and performance optimizations
 */
export const ProductGrid = memo(() => {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [compareList, setCompareList] = useState<number[]>([]);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const toggleCompare = useCallback((productId: number) => {
    setCompareList((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : prev.length < 4
        ? [...prev, productId]
        : prev
    );
  }, []);

  const formatPrice = useCallback((price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  }, []);

  const productsWithOptimizedData = useMemo(() => {
    return mockProducts.map((product) => ({
      ...product,
      formattedPrice: formatPrice(product.price),
      formattedOriginalPrice: product.originalPrice
        ? formatPrice(product.originalPrice)
        : null,
    }));
  }, [formatPrice]);

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {mockProducts.length} products
        </p>
        {compareList.length > 0 && (
          <Button variant="outline" size="sm">
            <Compare className="h-4 w-4 mr-2" />
            Compare ({compareList.length})
          </Button>
        )}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {productsWithOptimizedData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-8">
        <Button variant="outline" size="lg">
          Load More Products
        </Button>
      </div>
    </div>
  );
});

ProductGrid.displayName = "ProductGrid";
