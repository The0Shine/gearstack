"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Filter } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const filterData = {
  categories: [
    { id: "processors", name: "Processors", count: 156 },
    { id: "graphics-cards", name: "Graphics Cards", count: 89 },
    { id: "motherboards", name: "Motherboards", count: 124 },
    { id: "memory", name: "Memory", count: 78 },
    { id: "storage", name: "Storage", count: 203 },
    { id: "power-supplies", name: "Power Supplies", count: 67 },
  ],
  brands: [
    { id: "intel", name: "Intel", count: 89 },
    { id: "amd", name: "AMD", count: 76 },
    { id: "nvidia", name: "NVIDIA", count: 45 },
    { id: "asus", name: "ASUS", count: 134 },
    { id: "msi", name: "MSI", count: 98 },
    { id: "gigabyte", name: "Gigabyte", count: 87 },
    { id: "corsair", name: "Corsair", count: 56 },
  ],
  features: [
    { id: "ray-tracing", name: "Ray Tracing" },
    { id: "rgb-lighting", name: "RGB Lighting" },
    { id: "overclockable", name: "Overclockable" },
    { id: "wifi-6", name: "WiFi 6" },
    { id: "ddr5-support", name: "DDR5 Support" },
    { id: "pcie-5", name: "PCIe 5.0" },
  ],
}

export function ProductFilters() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 50000000])
  const [openSections, setOpenSections] = useState({
    categories: true,
    brands: true,
    price: true,
    features: false,
  })

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const toggleBrand = (brandId: string) => {
    setSelectedBrands((prev) => (prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId]))
  }

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId],
    )
  }

  const clearAllFilters = () => {
    setSelectedCategories([])
    setSelectedBrands([])
    setSelectedFeatures([])
    setPriceRange([0, 50000000])
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const activeFiltersCount = selectedCategories.length + selectedBrands.length + selectedFeatures.length

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          <h2 className="text-lg font-semibold">Filters</h2>
          {activeFiltersCount > 0 && <Badge variant="secondary">{activeFiltersCount}</Badge>}
        </div>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            Clear All
          </Button>
        )}
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedCategories.map((categoryId) => {
            const category = filterData.categories.find((c) => c.id === categoryId)
            return (
              <Badge key={categoryId} variant="secondary" className="gap-1">
                {category?.name}
                <X className="h-3 w-3 cursor-pointer" onClick={() => toggleCategory(categoryId)} />
              </Badge>
            )
          })}
          {selectedBrands.map((brandId) => {
            const brand = filterData.brands.find((b) => b.id === brandId)
            return (
              <Badge key={brandId} variant="secondary" className="gap-1">
                {brand?.name}
                <X className="h-3 w-3 cursor-pointer" onClick={() => toggleBrand(brandId)} />
              </Badge>
            )
          })}
          {selectedFeatures.map((featureId) => {
            const feature = filterData.features.find((f) => f.id === featureId)
            return (
              <Badge key={featureId} variant="secondary" className="gap-1">
                {feature?.name}
                <X className="h-3 w-3 cursor-pointer" onClick={() => toggleFeature(featureId)} />
              </Badge>
            )
          })}
        </div>
      )}

      {/* Categories Filter */}
      <Card>
        <Collapsible
          open={openSections.categories}
          onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, categories: open }))}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="text-base">Categories</CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {filterData.categories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() => toggleCategory(category.id)}
                      />
                      <label htmlFor={category.id} className="text-sm cursor-pointer">
                        {category.name}
                      </label>
                    </div>
                    <span className="text-xs text-muted-foreground">({category.count})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Brands Filter */}
      <Card>
        <Collapsible
          open={openSections.brands}
          onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, brands: open }))}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="text-base">Brands</CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {filterData.brands.slice(0, 6).map((brand) => (
                  <div key={brand.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={brand.id}
                        checked={selectedBrands.includes(brand.id)}
                        onCheckedChange={() => toggleBrand(brand.id)}
                      />
                      <label htmlFor={brand.id} className="text-sm cursor-pointer">
                        {brand.name}
                      </label>
                    </div>
                    <span className="text-xs text-muted-foreground">({brand.count})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Price Range Filter */}
      <Card>
        <Collapsible
          open={openSections.price}
          onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, price: open }))}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="text-base">Price Range</CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={50000000}
                  step={100000}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm">
                  <span>{formatPrice(priceRange[0])}</span>
                  <span>{formatPrice(priceRange[1])}</span>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Features Filter */}
      <Card>
        <Collapsible
          open={openSections.features}
          onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, features: open }))}
        >
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="text-base">Features</CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {filterData.features.map((feature) => (
                  <div key={feature.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={feature.id}
                      checked={selectedFeatures.includes(feature.id)}
                      onCheckedChange={() => toggleFeature(feature.id)}
                    />
                    <label htmlFor={feature.id} className="text-sm cursor-pointer">
                      {feature.name}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </div>
  )
}
