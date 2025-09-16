/**
 * User Menu component
 * Handles user authentication and account menu
 */

"use client";

import Link from "next/link";
import {
  User,
  Settings,
  LogOut,
  Package,
  Heart,
  Shield,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserMenuProps {
  className?: string;
}

/**
 * User Menu Component
 */
export function UserMenu({ className }: UserMenuProps) {
  const { user, logout, switchRole } = useAuth();

  if (!user) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/auth/login">Sign In</Link>
        </Button>
        <Button size="sm" asChild>
          <Link href="/auth/signup">Sign Up</Link>
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={`relative ${className}`}>
          <User className="h-5 w-5" />
          <Badge
            variant="secondary"
            className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs"
          >
            {user.role === "admin" ? "A" : user.role === "seller" ? "S" : "C"}
          </Badge>
          <span className="sr-only">User menu - {user.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        {/* User Info */}
        <div className="px-2 py-1.5">
          <p className="text-sm font-medium">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.email}</p>
          <Badge variant="outline" className="mt-1 text-xs">
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </Badge>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/orders" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Orders
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/wishlist" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            Wishlist
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </DropdownMenuItem>

        {/* Role-specific menu items */}
        {user.role === "seller" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link
                href="/seller/dashboard"
                className="flex items-center gap-2"
              >
                <Store className="h-4 w-4" />
                Seller Dashboard
              </Link>
            </DropdownMenuItem>
          </>
        )}

        {user.role === "admin" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/admin" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Admin Panel
              </Link>
            </DropdownMenuItem>
          </>
        )}

        {/* Role switching for demo */}
        <DropdownMenuSeparator />
        <div className="px-2 py-1">
          <p className="text-xs text-muted-foreground mb-1">
            Switch Role (Demo)
          </p>
          <div className="flex gap-1">
            <Button
              variant={user.role === "customer" ? "default" : "outline"}
              size="sm"
              className="h-6 text-xs"
              onClick={() => switchRole("customer")}
            >
              Customer
            </Button>
            <Button
              variant={user.role === "seller" ? "default" : "outline"}
              size="sm"
              className="h-6 text-xs"
              onClick={() => switchRole("seller")}
            >
              Seller
            </Button>
            <Button
              variant={user.role === "admin" ? "default" : "outline"}
              size="sm"
              className="h-6 text-xs"
              onClick={() => switchRole("admin")}
            >
              Admin
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="flex items-center gap-2 text-destructive focus:text-destructive"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
