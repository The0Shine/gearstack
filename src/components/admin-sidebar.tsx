"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  AlertTriangle,
  MessageSquare,
  Shield,
} from "lucide-react"

interface AdminSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function AdminSidebar({ activeTab, onTabChange }: AdminSidebarProps) {
  const menuItems = [
    {
      id: "overview",
      label: "Overview",
      icon: <LayoutDashboard className="h-4 w-4" />,
      badge: null,
    },
    {
      id: "users",
      label: "Users",
      icon: <Users className="h-4 w-4" />,
      badge: "12,847",
    },
    {
      id: "products",
      label: "Products",
      icon: <Package className="h-4 w-4" />,
      badge: "3,256",
    },
    {
      id: "orders",
      label: "Orders",
      icon: <ShoppingCart className="h-4 w-4" />,
      badge: "127",
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 className="h-4 w-4" />,
      badge: null,
    },
    {
      id: "reviews",
      label: "Reviews",
      icon: <MessageSquare className="h-4 w-4" />,
      badge: "45",
    },
    {
      id: "security",
      label: "Security",
      icon: <Shield className="h-4 w-4" />,
      badge: null,
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="h-4 w-4" />,
      badge: null,
    },
  ]

  return (
    <div className="w-64 bg-card border-r border-border">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">T</span>
          </div>
          <div>
            <h2 className="font-bold">TechHub</h2>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => onTabChange(item.id)}
            >
              {item.icon}
              <span className="ml-2">{item.label}</span>
              {item.badge && (
                <Badge variant="secondary" className="ml-auto text-xs">
                  {item.badge}
                </Badge>
              )}
            </Button>
          ))}
        </nav>

        <div className="mt-8 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium">System Status</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">3 items need attention</p>
          <Button size="sm" variant="outline" className="w-full bg-transparent">
            View Details
          </Button>
        </div>
      </div>
    </div>
  )
}
