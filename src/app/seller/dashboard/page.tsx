import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  Plus,
  Eye,
  Edit,
  Store,
  BarChart3,
  Settings
} from "lucide-react";

export const metadata: Metadata = {
  title: "Seller Dashboard - GearStack",
  description: "Manage your products and sales on GearStack",
};

const stats = [
  {
    title: "Total Products",
    value: "234",
    change: "+12",
    trend: "up",
    icon: Package,
  },
  {
    title: "Orders This Month",
    value: "89",
    change: "+23%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    title: "Revenue",
    value: "$12,543",
    change: "+18%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "+0.5%",
    trend: "up",
    icon: TrendingUp,
  },
];

const recentProducts = [
  { 
    id: "1", 
    name: "RTX 4090 Gaming GPU", 
    price: "$1,599", 
    stock: 12, 
    status: "active",
    sales: 45 
  },
  { 
    id: "2", 
    name: "Intel i9-13900K CPU", 
    price: "$589", 
    stock: 8, 
    status: "active",
    sales: 32 
  },
  { 
    id: "3", 
    name: "DDR5 32GB RAM Kit", 
    price: "$299", 
    stock: 0, 
    status: "out_of_stock",
    sales: 28 
  },
  { 
    id: "4", 
    name: "Samsung 980 PRO SSD", 
    price: "$149", 
    stock: 25, 
    status: "active",
    sales: 67 
  },
];

const recentOrders = [
  { id: "#12345", product: "RTX 4090 Gaming GPU", customer: "John D.", amount: "$1,599", status: "shipped" },
  { id: "#12346", product: "Intel i9-13900K CPU", customer: "Jane S.", amount: "$589", status: "processing" },
  { id: "#12347", product: "Samsung 980 PRO SSD", customer: "Bob J.", amount: "$149", status: "completed" },
];

export default function SellerDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/50">
        <div className="container py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Store className="h-8 w-8 text-primary" />
                Seller Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your products and track your sales
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-500">{stat.change}</span>
                      <span>from last month</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Products */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Your Products</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{product.price}</span>
                          <span>•</span>
                          <span>{product.stock} in stock</span>
                          <span>•</span>
                          <span>{product.sales} sold</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={product.status === 'active' ? 'default' : 'destructive'}
                          className="text-xs"
                        >
                          {product.status === 'active' ? 'Active' : 'Out of Stock'}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.product}</p>
                        <p className="text-xs text-muted-foreground">Customer: {order.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{order.amount}</p>
                        <Badge 
                          variant={
                            order.status === 'completed' ? 'default' :
                            order.status === 'processing' ? 'secondary' :
                            order.status === 'shipped' ? 'outline' : 'destructive'
                          }
                          className="text-xs"
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <Plus className="h-6 w-6 mb-2" />
                  Add Product
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Package className="h-6 w-6 mb-2" />
                  Manage Inventory
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <ShoppingCart className="h-6 w-6 mb-2" />
                  View Orders
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <BarChart3 className="h-6 w-6 mb-2" />
                  Sales Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
