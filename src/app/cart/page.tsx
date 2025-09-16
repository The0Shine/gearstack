import type { Metadata } from "next";
import { ShoppingCart } from "@/components/shopping-cart";

export const metadata: Metadata = {
  title: "Shopping Cart - GearStack",
  description: "Review your items and proceed to checkout",
};

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <ShoppingCart />
    </div>
  );
}
