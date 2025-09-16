import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "@/lib/icons";
import Link from "next/link";
import Image from "next/image";

// Mock related products
const relatedProducts = [
  {
    id: 2,
    name: "NVIDIA GeForce RTX 4070",
    slug: "nvidia-rtx-4070",
    brand: "NVIDIA",
    price: 18500000,
    image: "/placeholder.svg",
    rating: 4.9,
    reviews: 89,
    badge: "New",
  },
  {
    id: 4,
    name: "ASUS ROG Strix B650E-E",
    slug: "asus-rog-strix-b650e-e",
    brand: "ASUS",
    price: 8500000,
    image: "/placeholder.svg",
    rating: 4.6,
    reviews: 78,
  },
  {
    id: 5,
    name: "Corsair Vengeance DDR5-5600",
    slug: "corsair-vengeance-ddr5-5600",
    brand: "Corsair",
    price: 3200000,
    image: "/placeholder.svg",
    rating: 4.5,
    reviews: 203,
  },
  {
    id: 6,
    name: "Samsung 980 PRO 2TB",
    slug: "samsung-980-pro-2tb",
    brand: "Samsung",
    price: 4800000,
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 445,
    badge: "Popular",
  },
];

interface RelatedProductsProps {
  currentProductId: number;
  category: string;
}

export function RelatedProducts({
  currentProductId,
  category,
}: RelatedProductsProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">You Might Also Like</h2>
        <Button variant="outline" asChild>
          <Link href={`/categories/${category.toLowerCase()}`}>
            View All {category}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <Card
            key={product.id}
            className="group hover:shadow-lg transition-shadow"
          >
            <CardHeader className="p-4">
              <div className="relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={300}
                  height={192}
                  className="w-full h-48 object-cover rounded-lg"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                />
                {product.badge && (
                  <Badge className="absolute top-2 left-2">
                    {product.badge}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="mb-2">
                <Badge variant="outline" className="text-xs">
                  {product.brand}
                </Badge>
              </div>

              <Link href={`/products/${product.slug}`}>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {product.name}
                </h3>
              </Link>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium ml-1">
                    {product.rating}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviews})
                </span>
              </div>

              <div className="mb-4">
                <span className="text-lg font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
              </div>

              <Button size="sm" className="w-full">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
