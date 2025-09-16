"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, User, Shield, Store, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

// Metadata moved to layout.tsx since this is a client component

const demoAccounts = [
  {
    role: "admin",
    email: "admin@gearstack.com",
    password: "admin123",
    name: "Admin User",
    description:
      "Full access to admin dashboard, user management, and system settings",
    features: [
      "View all users and orders",
      "Manage products and categories",
      "Access analytics and reports",
      "System configuration",
      "User role management",
    ],
    icon: Shield,
    color: "bg-red-500",
    dashboard: "/admin",
  },
  {
    role: "seller",
    email: "seller@gearstack.com",
    password: "seller123",
    name: "Seller User",
    description: "Manage your own products, inventory, and sales",
    features: [
      "Add and edit products",
      "Manage inventory levels",
      "View sales analytics",
      "Process orders",
      "Customer communication",
    ],
    icon: Store,
    color: "bg-blue-500",
    dashboard: "/seller/dashboard",
  },
  {
    role: "customer",
    email: "customer@gearstack.com",
    password: "customer123",
    name: "Customer User",
    description: "Browse products, make purchases, and manage orders",
    features: [
      "Browse product catalog",
      "Add items to cart",
      "Place orders",
      "Track order status",
      "Manage wishlist",
    ],
    icon: User,
    color: "bg-green-500",
    dashboard: "/dashboard",
  },
  {
    role: "demo",
    email: "demo@gearstack.com",
    password: "demo123",
    name: "Demo User",
    description: "General demo account for testing basic features",
    features: [
      "Browse all features",
      "Test shopping flow",
      "Explore UI components",
      "Switch between roles",
      "Full feature access",
    ],
    icon: Eye,
    color: "bg-purple-500",
    dashboard: "/dashboard",
  },
];

export default function DemoAccountsPage() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/50">
        <div className="container py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Demo Accounts</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Use these test accounts to explore different user roles and
              features in GearStack. Each account has different permissions and
              access levels.
            </p>
          </div>

          {/* Demo Accounts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {demoAccounts.map((account) => {
              const Icon = account.icon;
              return (
                <Card key={account.role} className="relative overflow-hidden">
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${account.color}`}
                  />

                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`p-2 rounded-lg ${account.color} text-white`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {account.name}
                          <Badge variant="outline" className="text-xs">
                            {account.role.toUpperCase()}
                          </Badge>
                        </CardTitle>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {account.description}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Login Credentials */}
                    <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Email:</span>
                        <div className="flex items-center gap-2">
                          <code className="text-sm bg-background px-2 py-1 rounded">
                            {account.email}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(account.email)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Password:</span>
                        <div className="flex items-center gap-2">
                          <code className="text-sm bg-background px-2 py-1 rounded">
                            {account.password}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(account.password)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="font-medium mb-2">
                        Features & Permissions:
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {account.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-primary rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button asChild className="flex-1">
                        <Link href="/auth/login">Login as {account.role}</Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href={account.dashboard}>
                          <Eye className="h-4 w-4 mr-2" />
                          Dashboard
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>How to Use Demo Accounts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">🔐 Login Process</h4>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Click "Login as [role]" button above</li>
                    <li>Copy the email and password</li>
                    <li>Paste into the login form</li>
                    <li>You'll be redirected to the appropriate dashboard</li>
                  </ol>
                </div>

                <div>
                  <h4 className="font-medium mb-2">🔄 Role Switching</h4>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Once logged in, click your user menu</li>
                    <li>Use the "Switch Role" buttons</li>
                    <li>Experience different user perspectives</li>
                    <li>Each role has different features and access</li>
                  </ol>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>💡 Tip:</strong> These are demo accounts with mock
                  data. In a production environment, you would integrate with a
                  real authentication system and database for user management.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
