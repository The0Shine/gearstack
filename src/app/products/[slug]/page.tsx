import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductDetail } from "@/components/product-detail";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Mock product data - in real app this would come from API/database
const mockProduct = {
  id: 1,
  name: "Intel Core i7-13700K",
  slug: "intel-core-i7-13700k",
  brand: "Intel",
  category: "Processors",
  price: 12500000,
  originalPrice: 13200000,
  images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  rating: 4.8,
  reviews: 124,
  badge: "Best Seller",
  inStock: true,
  stockCount: 15,
  description:
    "The Intel Core i7-13700K is a high-performance 13th generation processor featuring 16 cores and 24 threads. Built on Intel's advanced architecture, it delivers exceptional performance for gaming, content creation, and professional workloads.",
  specifications: [
    { group: "Performance", name: "Cores", value: "16 (8P + 8E)" },
    { group: "Performance", name: "Threads", value: "24" },
    { group: "Performance", name: "Base Clock", value: "3.4 GHz" },
    { group: "Performance", name: "Max Boost Clock", value: "5.4 GHz" },
    { group: "Technical", name: "Socket", value: "LGA1700" },
    { group: "Technical", name: "Process", value: "Intel 7 (10nm)" },
    { group: "Technical", name: "TDP", value: "125W" },
    { group: "Technical", name: "Max Memory", value: "DDR5-5600, DDR4-3200" },
    {
      group: "Features",
      name: "Integrated Graphics",
      value: "Intel UHD Graphics 770",
    },
    { group: "Features", name: "PCIe Support", value: "PCIe 5.0 & 4.0" },
  ],
  features: [
    "16 cores with Intel's hybrid architecture",
    "Up to 5.4GHz max boost clock",
    "Support for DDR5 and DDR4 memory",
    "PCIe 5.0 support for latest GPUs",
    "Intel UHD Graphics 770 integrated",
    "Unlocked for overclocking",
  ],
  warranty: "3 years manufacturer warranty",
  shipping: "Free shipping on orders over ₫500,000",
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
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
                <BreadcrumbLink
                  href={`/categories/${mockProduct.category.toLowerCase()}`}
                >
                  {mockProduct.category}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{mockProduct.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Product Detail */}
          <ProductDetail product={mockProduct} />

          {/* Reviews Section - Removed for bundle optimization */}
          {/* <div className="mt-16">
            <ProductReviews productId={mockProduct.id} />
          </div> */}

          {/* Related Products - Removed for bundle optimization */}
          {/* <div className="mt-16">
            <RelatedProducts
              currentProductId={mockProduct.id}
              category={mockProduct.category}
            />
          </div> */}
        </div>
      </main>

      <Footer />
    </div>
  );
}
