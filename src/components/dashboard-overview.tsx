"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ShoppingCart, Heart, Package, Star, TrendingUp, Eye, Settings } from "lucide-react"

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's what's happening with your account</p>
        </div>
        <Button>
          <Settings className="mr-2 h-4 w-4" />
          Account Settings
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wishlist Items</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">3 price drops available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">PC Builds</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">2 builds shared publicly</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reviews Written</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">Average 4.8 stars</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                id: "#TH-2024-001",
                product: "ASUS ROG Strix RTX 4080",
                status: "Delivered",
                date: "2024-01-15",
                amount: "28,500,000 ₫",
              },
              {
                id: "#TH-2024-002",
                product: "Intel Core i7-13700K",
                status: "Shipped",
                date: "2024-01-12",
                amount: "9,200,000 ₫",
              },
              {
                id: "#TH-2024-003",
                product: "Corsair Vengeance DDR5",
                status: "Processing",
                date: "2024-01-10",
                amount: "3,800,000 ₫",
              },
            ].map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{order.product}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.id} • {order.date}
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <Badge
                    variant={
                      order.status === "Delivered" ? "default" : order.status === "Shipped" ? "secondary" : "outline"
                    }
                  >
                    {order.status}
                  </Badge>
                  <p className="text-sm font-medium">{order.amount}</p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full bg-transparent">
              View All Orders
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Price Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                product: "MSI GeForce RTX 4070",
                currentPrice: "18,500,000 ₫",
                targetPrice: "17,000,000 ₫",
                progress: 75,
              },
              {
                product: "AMD Ryzen 7 7800X3D",
                currentPrice: "12,800,000 ₫",
                targetPrice: "11,500,000 ₫",
                progress: 45,
              },
              {
                product: "Samsung 980 PRO 2TB",
                currentPrice: "4,200,000 ₫",
                targetPrice: "3,800,000 ₫",
                progress: 90,
              },
            ].map((alert, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{alert.product}</p>
                  <Badge variant="outline" className="text-xs">
                    {alert.progress}% to target
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Current: {alert.currentPrice}</span>
                  <span className="text-primary">Target: {alert.targetPrice}</span>
                </div>
                <Progress value={alert.progress} className="h-2" />
              </div>
            ))}
            <Button variant="outline" className="w-full bg-transparent">
              Manage Price Alerts
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <ShoppingCart className="h-6 w-6 mb-2" />
              Continue Shopping
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <TrendingUp className="h-6 w-6 mb-2" />
              Build New PC
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Heart className="h-6 w-6 mb-2" />
              View Wishlist
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Eye className="h-6 w-6 mb-2" />
              Browse Deals
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
