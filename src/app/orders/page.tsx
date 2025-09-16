import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Truck, CheckCircle, Clock } from "lucide-react"

const orders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "delivered",
    total: "25,500,000",
    items: [
      { name: "Intel Core i7-13700K", quantity: 1, price: "12,500,000" },
      { name: "ASUS ROG Motherboard", quantity: 1, price: "8,500,000" },
      { name: "Corsair DDR5 32GB", quantity: 1, price: "4,500,000" },
    ],
  },
  {
    id: "ORD-002",
    date: "2024-01-20",
    status: "shipping",
    total: "18,500,000",
    items: [{ name: "NVIDIA GeForce RTX 4070", quantity: 1, price: "18,500,000" }],
  },
]

const statusConfig = {
  pending: { icon: Clock, color: "bg-yellow-500", text: "Pending" },
  processing: { icon: Package, color: "bg-blue-500", text: "Processing" },
  shipping: { icon: Truck, color: "bg-purple-500", text: "Shipping" },
  delivered: { icon: CheckCircle, color: "bg-green-500", text: "Delivered" },
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">My Orders</h1>

          <div className="space-y-6">
            {orders.map((order) => {
              const StatusIcon = statusConfig[order.status as keyof typeof statusConfig].icon
              const statusColor = statusConfig[order.status as keyof typeof statusConfig].color
              const statusText = statusConfig[order.status as keyof typeof statusConfig].text

              return (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Order {order.id}</CardTitle>
                        <CardDescription>Placed on {order.date}</CardDescription>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={`${statusColor} text-white`}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusText}
                        </Badge>
                        <div className="text-right">
                          <div className="font-semibold">₫{order.total}</div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-muted-foreground">Quantity: {item.quantity}</div>
                          </div>
                          <div className="font-semibold">₫{item.price}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {order.status === "delivered" && (
                        <Button variant="outline" size="sm">
                          Write Review
                        </Button>
                      )}
                      {order.status === "shipping" && (
                        <Button variant="outline" size="sm">
                          Track Package
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
