"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Eye, Share2, Trash2, Copy } from "lucide-react";

// Mock saved builds data
const mockSavedBuilds = [
  {
    id: 1,
    name: "Gaming Beast 2024",
    description: "High-end gaming build for 4K gaming",
    totalPrice: 45000000,
    components: 8,
    performance: 95,
    isPublic: true,
    likes: 24,
    views: 156,
    createdAt: "2024-01-15",
    thumbnail: "/gaming-pc-build.jpg",
  },
  {
    id: 2,
    name: "Budget Workstation",
    description: "Affordable build for productivity work",
    totalPrice: 18000000,
    components: 7,
    performance: 72,
    isPublic: false,
    likes: 0,
    views: 0,
    createdAt: "2024-01-10",
    thumbnail: "/budget-pc-build.jpg",
  },
  {
    id: 3,
    name: "Content Creator Pro",
    description: "Optimized for video editing and streaming",
    totalPrice: 35000000,
    components: 8,
    performance: 88,
    isPublic: true,
    likes: 18,
    views: 89,
    createdAt: "2024-01-08",
    thumbnail: "/creator-pc-build.jpg",
  },
];

export function SavedBuilds() {
  const [builds, setBuilds] = useState(mockSavedBuilds);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const deleteBuild = (buildId: number) => {
    setBuilds(builds.filter((build) => build.id !== buildId));
  };

  const togglePublic = (buildId: number) => {
    setBuilds(
      builds.map((build) =>
        build.id === buildId ? { ...build, isPublic: !build.isPublic } : build
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Saved Builds</h2>
          <p className="text-muted-foreground">Manage your custom PC builds</p>
        </div>
        <Button>Create New Build</Button>
      </div>

      {/* Builds Grid */}
      {builds.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              No saved builds yet
            </div>
            <Button>Create Your First Build</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {builds.map((build) => (
            <Card
              key={build.id}
              className="group hover:shadow-lg transition-shadow"
            >
              <CardHeader className="p-4">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={build.thumbnail || "/placeholder.svg"}
                    alt={build.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    {build.isPublic && (
                      <Badge variant="secondary" className="text-xs">
                        Public
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {build.performance}/100
                    </Badge>
                  </div>
                </div>

                <CardTitle className="text-lg">{build.name}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {build.description}
                </p>
              </CardHeader>

              <CardContent className="p-4 pt-0">
                {/* Build Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Components</div>
                    <div className="font-semibold">{build.components}/8</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Total Price</div>
                    <div className="font-semibold text-primary">
                      {formatPrice(build.totalPrice)}
                    </div>
                  </div>
                </div>

                {/* Public Build Stats */}
                {build.isPublic && (
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      {build.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {build.views}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Copy className="h-4 w-4 mr-2" />
                    Load
                  </Button>
                  <Button size="sm" variant="outline">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteBuild(build.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="text-xs text-muted-foreground mt-3">
                  Created {build.createdAt}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Community Builds Section */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold">Community Builds</h3>
            <p className="text-muted-foreground">
              Popular builds from the community
            </p>
          </div>
          <Button variant="outline">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockSavedBuilds
            .filter((build) => build.isPublic)
            .map((build) => (
              <Card
                key={`community-${build.id}`}
                className="group hover:shadow-lg transition-shadow"
              >
                <CardHeader className="p-4">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={build.thumbnail || "/placeholder.svg"}
                      alt={build.name}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-2 left-2 text-xs">
                      Community
                    </Badge>
                  </div>

                  <CardTitle className="text-lg">{build.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    by GearBuilder92
                  </p>
                </CardHeader>

                <CardContent className="p-4 pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-lg font-bold text-primary">
                      {formatPrice(build.totalPrice)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        {build.likes}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {build.views}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Copy className="h-4 w-4 mr-2" />
                      Clone Build
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
