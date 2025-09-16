import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductGrid } from "@/components/product-grid";
import { ProductFilters } from "@/components/product-filters";
import { ProductSort } from "@/components/product-sort";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { q: query = "" } = await searchParams;

  return {
    title: query
      ? `Search results for "${query}" - GearStack`
      : "Search - GearStack",
    description: query
      ? `Find the best PC components and electronics matching "${query}"`
      : "Search for PC components, electronics, and gaming gear",
  };
}

async function SearchResults({ searchParams }: SearchPageProps) {
  const { q: query = "", category } = await searchParams;

  // In a real app, you would fetch search results based on the query
  const resultCount = 42; // Mock result count

  return (
    <div className="container py-6">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Search Results</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Search className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {query ? `Search results for "${query}"` : "Search Results"}
            </h1>
            <div className="flex items-center gap-2">
              <p className="text-muted-foreground">
                {resultCount} products found
              </p>
              {category && <Badge variant="secondary">in {category}</Badge>}
            </div>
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

        {/* Search Results Grid */}
        <div className="lg:col-span-3">
          {query ? (
            <ProductGrid />
          ) : (
            <div className="text-center py-12">
              <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold mb-2">Start your search</h2>
              <p className="text-muted-foreground">
                Enter a search term to find products
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default async function SearchPage(props: SearchPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="container py-6">
              <div className="animate-pulse">
                <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
                <div className="h-4 bg-muted rounded w-1/2 mb-8"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div className="lg:col-span-1">
                    <div className="h-96 bg-muted rounded"></div>
                  </div>
                  <div className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-80 bg-muted rounded"></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        >
          <SearchResults {...props} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
