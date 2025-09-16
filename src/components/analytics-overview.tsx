"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign, Eye, Star } from "lucide-react"

export function AnalyticsOverview() {
  const topProducts = [
    { name: "ASUS ROG Strix RTX 4080", sales: 145, revenue: "₫4,132,500,000", trend: "up" },
    { name: "Intel Core i7-13700K", sales: 123, revenue: "₫1,131,600,000", trend: "up" },
    { name: "Corsair Vengeance DDR5", sales: 98, revenue: "₫372,400,000", trend: "down" },
    { name: "MSI MAG B650 Tomahawk", sales: 87, revenue: "₫365,400,000", trend: "up" },
    { name: "Samsung 980 PRO 2TB", sales: 76, revenue: "₫319,200,000", trend: "up" },
  ]

  const categoryPerformance = [
    { category: "Graphics Cards", revenue: "₫8,450,000,000", percentage: 35, growth: "+12.5%" },
    { category: "Processors", revenue: "₫4,230,000,000", percentage: 18, growth: "+8.2%" },
    { category: "Memory", revenue: "₫3,120,000,000", percentage: 13, growth: "+15.3%" },
    { category: "Motherboards", revenue: "₫2,890,000,000", percentage: 12, growth: "+5.7%" },
    { category: "Storage", revenue: "₫2,340,000,000", percentage: 10, growth: "+22.1%" },
    { category: "Others", revenue: "₫2,970,000,000", percentage: 12, growth: "+3.4%" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Analytics Overview</h2>
        <p className="text-muted-foreground">Detailed insights into your business performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₫24,000,000,000</div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+12.5%</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+8.2%</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.24%</div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingDown className="h-3 w-3 text-red-600" />
              <span className="text-red-600">-0.3%</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₫8,430,000</div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+5.7%</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{product.name}</span>
                    {product.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{product.sales} sales</span>
                    <span>{product.revenue}</span>
                  </div>
                </div>
                <Badge variant="outline">#{index + 1}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryPerformance.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{category.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{category.revenue}</span>
                    <Badge variant="outline" className="text-xs">
                      {category.growth}
                    </Badge>
                  </div>
                </div>
                <Progress value={category.percentage} className="h-2" />
                <div className="text-xs text-muted-foreground">{category.percentage}% of total revenue</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              User Engagement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm">Daily Active Users</span>
              <span className="font-medium">4,567</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Session Duration</span>
              <span className="font-medium">8m 34s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Bounce Rate</span>
              <span className="font-medium">23.4%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Traffic Sources
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm">Direct</span>
              <span className="font-medium">45.2%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Search Engines</span>
              <span className="font-medium">32.1%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Social Media</span>
              <span className="font-medium">22.7%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Customer Satisfaction
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm">Average Rating</span>
              <span className="font-medium">4.7/5.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Total Reviews</span>
              <span className="font-medium">2,847</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Response Rate</span>
              <span className="font-medium">94.2%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
