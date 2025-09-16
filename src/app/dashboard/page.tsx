import type { Metadata } from "next"
import { DashboardOverview } from "@/components/dashboard-overview"

export const metadata: Metadata = {
  title: "Dashboard - TechHub",
  description: "Your TechHub dashboard",
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <DashboardOverview />
    </div>
  )
}
