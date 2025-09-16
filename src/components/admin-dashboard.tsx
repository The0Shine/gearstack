"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  Package,
  AlertTriangle,
  DollarSign,
  Eye,
  Settings,
  BarChart3,
  UserCheck,
  PackageCheck,
  Clock,
} from "lucide-react"
import { AdminSidebar } from "./admin-sidebar"
import { UserManagement } from "./user-management"
import { ProductManagement } from "./product-management"
import { OrderManagement } from "./order-management"
import { AnalyticsOverview } from "./analytics-overview"

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = [
    {
      title: "Total Revenue",
      value: "₫2,450,000,000",
      change: "+12.5%",
      icon: <DollarSign className="h-4 w-4" />,
      trend: "up",
    },
    {
      title: "Total Users",
      value: "12,847",
      change: "+8.2%",
      icon: <Users className="h-4 w-4" />,
      trend: "up",
    },
    {
      title: "Total Products",
      value: "3,256",
      change: "+15.3%",
      icon: <Package className="h-4 w-4" />,
      trend: "up",
    },
    {
      title: "Pending Orders",
      value: "127",
      change: "-5.1%",
      icon: <Clock className="h-4 w-4" />,
      trend: "down",
    },
  ]

  const recentActivity = [
    {
      type: "order",
      message: "New order #TH-2024-1547 placed",
      time: "2 minutes ago",
      status: "new",
    },
    {
      type: "user",
      message: "User john.doe@example.com registered",
      time: "5 minutes ago",
      status: "info",
    },
    {
      type: "product",
      message: "Product 'RTX 4080' stock low (3 remaining)",
      time: "10 minutes ago",
      status: "warning",
    },
    {
      type: "order",
      message: "Order #TH-2024-1546 shipped",
      time: "15 minutes ago",
      status: "success",
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, Administrator</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Eye className="mr-2 h-4 w-4" />
                View Site
              </Button>
              <Button>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </div>
          </div>

          {activeTab === "overview" && (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      {stat.icon}
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className={`text-xs ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {stat.change} from last month
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Charts and Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 flex items-center justify-center text-muted-foreground">
                      <div className="text-center">
                        <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                        <p>Revenue chart would be displayed here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${
                            activity.status === "new"
                              ? "bg-blue-500"
                              : activity.status === "warning"
                                ? "bg-yellow-500"
                                : activity.status === "success"
                                  ? "bg-green-500"
                                  : "bg-gray-500"
                          }`}
                        />
                        <div className="flex-1 space-y-1">
                          <p className="text-sm">{activity.message}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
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
                      <Package className="h-6 w-6 mb-2" />
                      Add Product
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <UserCheck className="h-6 w-6 mb-2" />
                      Verify Users
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <PackageCheck className="h-6 w-6 mb-2" />
                      Process Orders
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <AlertTriangle className="h-6 w-6 mb-2" />
                      View Alerts
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "users" && <UserManagement />}
          {activeTab === "products" && <ProductManagement />}
          {activeTab === "orders" && <OrderManagement />}
          {activeTab === "analytics" && <AnalyticsOverview />}
        </div>
      </div>
    </div>
  )
}
