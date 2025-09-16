"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Star, Search } from "lucide-react"
import type { Component } from "./pc-builder"

interface ComponentSelectorProps {
  componentType: string
  components: Component[]
  onSelect: (componentType: string, component: Component) => void
  selectedComponent: Component | null
}

export function ComponentSelector({ componentType, components, onSelect, selectedComponent }: ComponentSelectorProps) {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredComponents = components.filter(
    (component) =>
      component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      component.brand.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleSelect = (component: Component) => {
    onSelect(componentType, component)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={selectedComponent ? "outline" : "default"}>
          {selectedComponent ? "Change" : "Select Component"}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Select {componentType.charAt(0).toUpperCase() + componentType.slice(1)}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Components List */}
          <div className="max-h-96 overflow-y-auto space-y-3">
            {filteredComponents.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No components found matching your search.</div>
            ) : (
              filteredComponents.map((component) => (
                <Card
                  key={component.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedComponent?.id === component.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => handleSelect(component)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={component.image || "/placeholder.svg"}
                        alt={component.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{component.name}</h3>
                            <Badge variant="outline" className="mt-1">
                              {component.brand}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{formatPrice(component.price)}</div>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm">4.5</span>
                              <span className="text-sm text-muted-foreground">(124)</span>
                            </div>
                          </div>
                        </div>

                        {/* Key Specs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                          {Object.entries(component.specs)
                            .slice(0, 4)
                            .map(([key, value]) => (
                              <div key={key} className="text-sm">
                                <span className="text-muted-foreground capitalize">{key}:</span>
                                <span className="ml-1 font-medium">{value}</span>
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
