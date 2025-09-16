"use client";

import { useState, memo, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OptimizedButton } from "@/components/ui/optimized-button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCartContext } from "@/contexts/cart-context";

export function ShoppingCart() {
  const {
    state,
    removeItem: removeFromCart,
    updateQuantity: updateCartQuantity,
    getTotalPrice,
  } = useCartContext();
  const cartItems = state.items;

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const { toast } = useToast();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateCartQuantity(id, newQuantity);
  };

  const removeItem = (id: number) => {
    removeFromCart(id);
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "techhub10") {
      setAppliedPromo("TECHHUB10");
      toast({
        title: "Promo code applied!",
        description: "You saved 10% on your order.",
      });
    } else {
      toast({
        title: "Invalid promo code",
        description: "Please check your promo code and try again.",
        variant: "destructive",
      });
    }
    setPromoCode("");
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = appliedPromo === "TECHHUB10" ? subtotal * 0.1 : 0;
  const shipping = subtotal > 500000 ? 0 : 50000;
  const total = subtotal - discount + shipping;

  const inStockItems = cartItems.filter((item) => item.inStock);
  const outOfStockItems = cartItems.filter((item) => !item.inStock);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">
          Add some products to get started
        </p>
        <Link href="/products">
          <OptimizedButton>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </OptimizedButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-2 mb-8">
        <Link href="/products">
          <OptimizedButton variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </OptimizedButton>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
            <p className="text-muted-foreground">
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in
              your cart
            </p>
          </div>

          {/* In Stock Items */}
          {inStockItems.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Available Items ({inStockItems.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {inStockItems.map((item, index) => (
                  <div key={item.id}>
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0 relative">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {item.category}
                            </p>
                            {item.originalPrice && (
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-lg font-bold text-primary">
                                  {formatPrice(item.price)}
                                </span>
                                <span className="text-sm text-muted-foreground line-through">
                                  {formatPrice(item.originalPrice)}
                                </span>
                                <Badge variant="secondary" className="text-xs">
                                  Save{" "}
                                  {formatPrice(item.originalPrice - item.price)}
                                </Badge>
                              </div>
                            )}
                            {!item.originalPrice && (
                              <span className="text-lg font-bold text-primary">
                                {formatPrice(item.price)}
                              </span>
                            )}
                          </div>
                          <OptimizedButton
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive"
                            debounceMs={200}
                          >
                            <Trash2 className="h-4 w-4" />
                          </OptimizedButton>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <OptimizedButton
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              debounceMs={100}
                            >
                              <Minus className="h-3 w-3" />
                            </OptimizedButton>
                            <span className="w-12 text-center">
                              {item.quantity}
                            </span>
                            <OptimizedButton
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              disabled={item.quantity >= item.maxQuantity}
                              debounceMs={100}
                            >
                              <Plus className="h-3 w-3" />
                            </OptimizedButton>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-muted-foreground">
                                {formatPrice(item.price)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < inStockItems.length - 1 && (
                      <Separator className="mt-6" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Out of Stock Items */}
          {outOfStockItems.length > 0 && (
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">
                  Out of Stock Items ({outOfStockItems.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {outOfStockItems.map((item, index) => (
                  <div key={item.id} className="opacity-60">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0 relative">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <Badge variant="destructive" className="text-xs">
                            Out of Stock
                          </Badge>
                        </div>
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {item.category}
                            </p>
                            <span className="text-lg font-bold text-primary">
                              {formatPrice(item.price)}
                            </span>
                          </div>
                          <OptimizedButton
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive"
                            debounceMs={200}
                          >
                            <Trash2 className="h-4 w-4" />
                          </OptimizedButton>
                        </div>

                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs">
                            Notify when available
                          </Badge>
                          <div className="text-right">
                            <p className="font-semibold line-through text-muted-foreground">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < outOfStockItems.length - 1 && (
                      <Separator className="mt-6" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal ({inStockItems.length} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({appliedPromo})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>

              {shipping === 0 && subtotal > 500000 && (
                <p className="text-xs text-green-600">
                  Free shipping on orders over {formatPrice(500000)}
                </p>
              )}

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              {/* Promo Code */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1"
                  />
                  <OptimizedButton
                    variant="outline"
                    onClick={applyPromoCode}
                    disabled={!promoCode}
                    debounceMs={300}
                  >
                    <Tag className="h-4 w-4" />
                  </OptimizedButton>
                </div>
                {appliedPromo && (
                  <div className="flex items-center justify-between text-sm text-green-600">
                    <span>✓ {appliedPromo} applied</span>
                    <OptimizedButton
                      variant="ghost"
                      size="sm"
                      onClick={() => setAppliedPromo(null)}
                      className="h-auto p-0 text-xs"
                      debounceMs={200}
                    >
                      Remove
                    </OptimizedButton>
                  </div>
                )}
              </div>

              <Link href="/checkout">
                <OptimizedButton
                  className="w-full"
                  size="lg"
                  disabled={inStockItems.length === 0}
                  debounceMs={500}
                >
                  Proceed to Checkout
                </OptimizedButton>
              </Link>

              <p className="text-xs text-muted-foreground text-center">
                Secure checkout with SSL encryption
              </p>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">You might also like</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  name: "Samsung 980 PRO 2TB",
                  price: 4200000,
                  image: "/placeholder.svg",
                },
                {
                  name: "Corsair RM850x PSU",
                  price: 3500000,
                  image: "/placeholder.svg",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded overflow-hidden relative">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-sm text-primary font-semibold">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <OptimizedButton size="sm" variant="outline" debounceMs={200}>
                    Add
                  </OptimizedButton>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
