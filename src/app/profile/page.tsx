import type { Metadata } from "next"
import { UserProfile } from "@/components/user-profile"

export const metadata: Metadata = {
  title: "Profile - TechHub",
  description: "Manage your TechHub profile",
}

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <UserProfile />
    </div>
  )
}
