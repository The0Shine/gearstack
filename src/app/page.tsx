import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/features";
import { PRODUCT_CATEGORIES } from "@/constants";
import type { Product } from "@/types";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Cpu } from "lucide-react";

// Lazy load ALL heavy components
const FeaturedProducts = dynamic(
  () =>
    import("@/components/features").then((mod) => ({
      default: mod.FeaturedProducts,
    })),
  {
    loading: () => <div className="h-64 animate-pulse bg-muted rounded-lg" />,
  }
);

const CategoryGrid = dynamic(
  () =>
    import("@/components/features").then((mod) => ({
      default: mod.CategoryGrid,
    })),
  {
    loading: () => <div className="h-96 animate-pulse bg-muted rounded-lg" />,
  }
);

const FeaturesList = dynamic(
  () =>
    import("@/components/features").then((mod) => ({
      default: mod.FeaturesList,
    })),
  {
    loading: () => <div className="h-64 animate-pulse bg-muted rounded-lg" />,
  }
);

/**
 * Mock featured products data
 * In a real application, this would come from an API or database
 */
const featuredProducts: Product[] = [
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
  },
];

/**
 * GearStack Homepage Component
 * Displays hero section, featured products, categories, and features
 */

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Critical above-the-fold content - render immediately */}
        <HeroSection />

        {/* Below-the-fold content - lazy loaded */}
        <Suspense fallback={<div className="h-96 animate-pulse bg-muted" />}>
          <FeaturedProducts products={featuredProducts} />
        </Suspense>

        <Suspense fallback={<div className="h-64 animate-pulse bg-muted" />}>
          <div className="container py-8">
            <CategoryGrid categories={PRODUCT_CATEGORIES} />
          </div>
        </Suspense>

        <Suspense fallback={<div className="h-48 animate-pulse bg-muted" />}>
          <div className="container py-8">
            <FeaturesList />
          </div>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
