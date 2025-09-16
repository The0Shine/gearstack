"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Cpu, Monitor, Gamepad2, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const categories = [
  { name: "Processors", href: "/categories/processors", icon: Cpu },
  { name: "Graphics Cards", href: "/categories/graphics-cards", icon: Monitor },
  { name: "Gaming", href: "/categories/gaming", icon: Gamepad2 },
  { name: "PC Builder", href: "/pc-builder", icon: Wrench },
]

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <div className="flex flex-col gap-4 py-4">
          <div className="flex items-center gap-2 px-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">TechHub</span>
          </div>

          <nav className="flex flex-col gap-2">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Link
                  key={category.name}
                  href={category.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-2 py-3 text-sm font-medium rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Icon className="h-5 w-5" />
                  {category.name}
                </Link>
              )
            })}
          </nav>

          <div className="border-t pt-4 mt-4">
            <div className="flex flex-col gap-2">
              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="px-2 py-2 text-sm hover:bg-accent rounded-lg transition-colors"
              >
                Profile
              </Link>
              <Link
                href="/orders"
                onClick={() => setOpen(false)}
                className="px-2 py-2 text-sm hover:bg-accent rounded-lg transition-colors"
              >
                Orders
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="px-2 py-2 text-sm hover:bg-accent rounded-lg transition-colors"
              >
                Wishlist
              </Link>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
