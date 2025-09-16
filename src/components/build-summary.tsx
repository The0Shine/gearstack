import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ShoppingCart, Zap, Thermometer, Gauge } from "lucide-react"
import type { BuildComponent } from "./pc-builder"

interface BuildSummaryProps {
  build: Record<string, BuildComponent>
  totalPrice: number
}

export function BuildSummary({ build, totalPrice }: BuildSummaryProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const getSelectedComponents = () => {
    return Object.values(build).filter((item) => item.component !== null)
  }

  const getRequiredComponents = () => {
    return Object.values(build).filter((item) => item.required)
  }

  const getCompletionPercentage = () => {
    const required = getRequiredComponents()
    const selectedRequired = required.filter((item) => item.component !== null)
    return Math.round((selectedRequired.length / required.length) * 100)
  }

  const getTotalPowerConsumption = () => {
    return Object.values(build).reduce((total, item) => {
      return total + (item.component?.powerConsumption || 0)
    }, 0)
  }

  const getEstimatedPerformance = () => {
    const cpu = build.cpu?.component
    const gpu = build.gpu?.component

    if (!cpu) return 0

    let score = 60 // Base score for having a CPU

    if (gpu) {
      score += 30 // Significant boost for dedicated GPU
    }

    // Simple scoring based on price (higher price = better performance)
    if (cpu.price > 10000000) score += 10
    if (gpu && gpu.price > 15000000) score += 10

    return Math.min(score, 100)
  }

  const completionPercentage = getCompletionPercentage()
  const powerConsumption = getTotalPowerConsumption()
  const performanceScore = getEstimatedPerformance()

  return (
    <div className="space-y-6">
      {/* Build Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gauge className="h-5 w-5" />
            Build Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Completion</span>
              <span>{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>

          <div className="text-sm text-muted-foreground">
            {getSelectedComponents().length} of {Object.keys(build).length} components selected
          </div>
        </CardContent>
      </Card>

      {/* Price Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Price Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {getSelectedComponents().map((item) => (
            <div key={item.type} className="flex justify-between text-sm">
              <span className="capitalize">{item.type}</span>
              <span>{formatPrice(item.component!.price)}</span>
            </div>
          ))}

          {getSelectedComponents().length > 0 && (
            <>
              <div className="border-t pt-3">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <Button className="w-full" disabled={completionPercentage < 100}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add All to Cart
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* System Stats */}
      <Card>
        <CardHeader>
          <CardTitle>System Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Power Consumption */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span className="text-sm">Power Draw</span>
            </div>
            <Badge variant={powerConsumption > 600 ? "destructive" : "secondary"}>{powerConsumption}W</Badge>
          </div>

          {/* Performance Score */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-blue-500" />
              <span className="text-sm">Performance</span>
            </div>
            <Badge variant={performanceScore > 80 ? "default" : "secondary"}>{performanceScore}/100</Badge>
          </div>

          {/* Temperature Estimate */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-red-500" />
              <span className="text-sm">Est. Temp</span>
            </div>
            <Badge variant="outline">{build.cooling?.component ? "Good" : "Check Cooling"}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Get Recommendations
          </Button>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Check Compatibility
          </Button>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            View Performance
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
