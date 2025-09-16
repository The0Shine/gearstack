"use client";

import Link from "next/link";
import { Cpu } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "./mobile-nav";
import { Navigation, SearchBar, CartButton, UserMenu } from "./layout";

/**
 * Header Component
 * Main navigation header with logo, search, cart, and user menu
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between min-h-[4rem]">
        {/* Logo and Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">GearStack</span>
          </Link>

          {/* Desktop Navigation */}
          <Navigation className="hidden md:flex items-center gap-6" />
        </div>

        {/* Search Bar */}
        <SearchBar
          placeholder="Search for components, laptops, peripherals..."
          className="flex-1 max-w-md mx-6"
        />

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CartButton />
          <UserMenu />

          {/* Mobile Menu */}
          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
