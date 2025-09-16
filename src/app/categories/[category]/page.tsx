import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PRODUCT_CATEGORIES } from "@/constants";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Lazy load heavy components
const ProductGrid = dynamic(
  () =>
    import("@/components/product-grid").then((mod) => ({
      default: mod.ProductGrid,
    })),
  {
    loading: () => <div className="h-96 animate-pulse bg-muted rounded-lg" />,
  }
);

const ProductFilters = dynamic(
  () =>
    import("@/components/product-filters").then((mod) => ({
      default: mod.ProductFilters,
    })),
  {
    loading: () => <div className="h-64 animate-pulse bg-muted rounded-lg" />,
  }
);

const ProductSort = dynamic(
  () =>
    import("@/components/product-sort").then((mod) => ({
      default: mod.ProductSort,
    })),
  {
    loading: () => <div className="h-12 animate-pulse bg-muted rounded-lg" />,
  }
);

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = PRODUCT_CATEGORIES.find((cat) => cat.id === categoryId);

  if (!category) {
    return {
      title: "Category Not Found - GearStack",
      description: "The requested category could not be found.",
    };
  }

  return {
    title: `${category.name} - GearStack`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categoryId } = await params;
  const category = PRODUCT_CATEGORIES.find((cat) => cat.id === categoryId);

  if (!category) {
    notFound();
  }

  const Icon = category.icon;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container py-6">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/products">Products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{category.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Category Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                {Icon ? <Icon className="h-6 w-6" /> : null}
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
                <p className="text-muted-foreground">{category.description}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {category.count}
                </p>
              </div>
            </div>
            <ProductSort />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <ProductFilters />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <ProductGrid />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Generate static params for known categories
export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((category) => ({
    category: category.id,
  }));
}
