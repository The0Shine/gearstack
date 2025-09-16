import type { Metadata } from "next"
import { OrderConfirmation } from "@/components/order-confirmation"

export const metadata: Metadata = {
  title: "Order Confirmation - TechHub",
  description: "Your order has been confirmed",
}

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <OrderConfirmation />
    </div>
  )
}
