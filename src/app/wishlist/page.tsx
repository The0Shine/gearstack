import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Trash2, Star } from "lucide-react";

const wishlistItems = [
  {
    id: 1,
    name: "AMD Ryzen 9 7900X",
    price: "15,500,000",
    originalPrice: "16,200,000",
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 89,
    inStock: true,
    badge: "Sale",
  },
  {
    id: 2,
    name: "ASUS ROG Strix RTX 4080",
    price: "32,500,000",
    image: "/placeholder.svg",
    rating: 4.9,
    reviews: 156,
    inStock: false,
    badge: "Out of Stock",
  },
];

export default function WishlistPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">My Wishlist</h1>
            <div className="text-muted-foreground">
              {wishlistItems.length} items
            </div>
          </div>

          {wishlistItems.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">
                  Your wishlist is empty
                </h3>
                <p className="text-muted-foreground mb-4">
                  Save items you love to buy them later
                </p>
                <Button asChild>
                  <a href="/products">Start Shopping</a>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <Card key={item.id} className="group">
                  <CardHeader className="p-4">
                    <div className="relative">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <Badge
                        className={`absolute top-2 left-2 ${
                          item.inStock ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        {item.badge}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-background/80 hover:bg-background"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <CardTitle className="text-lg mb-2">{item.name}</CardTitle>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium ml-1">
                          {item.rating}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({item.reviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary">
                        ₫{item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₫{item.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button className="w-full" disabled={!item.inStock}>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {item.inStock ? "Add to Cart" : "Out of Stock"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
