"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Star, ThumbsUp, ThumbsDown } from "@/lib/icons";

// Mock reviews data
const mockReviews = [
  {
    id: 1,
    user: "TechEnthusiast92",
    rating: 5,
    title: "Excellent performance for gaming and work",
    content:
      "This processor has exceeded my expectations. Gaming performance is outstanding and it handles my video editing workload with ease. The boost clocks are impressive and temperatures stay reasonable with a good cooler.",
    date: "2024-01-15",
    verified: true,
    helpful: 24,
    notHelpful: 2,
    images: ["/placeholder.svg"],
  },
  {
    id: 2,
    user: "BuilderPro",
    rating: 4,
    title: "Great CPU but runs hot",
    content:
      "Performance is fantastic, especially for the price point. However, it does run quite hot under load, so make sure you have adequate cooling. Overall very satisfied with the purchase.",
    date: "2024-01-10",
    verified: true,
    helpful: 18,
    notHelpful: 1,
  },
  {
    id: 3,
    user: "GamerX",
    rating: 5,
    title: "Perfect for high-end gaming",
    content:
      "Paired this with an RTX 4070 and getting amazing performance in all games. No bottlenecks whatsoever. The integrated graphics are also surprisingly capable for basic tasks.",
    date: "2024-01-08",
    verified: false,
    helpful: 12,
    notHelpful: 0,
  },
];

const ratingDistribution = [
  { stars: 5, count: 78, percentage: 63 },
  { stars: 4, count: 32, percentage: 26 },
  { stars: 3, count: 8, percentage: 6 },
  { stars: 2, count: 4, percentage: 3 },
  { stars: 1, count: 2, percentage: 2 },
];

export function ProductReviews({ productId }: { productId: number }) {
  const [sortBy, setSortBy] = useState("helpful");
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const averageRating = 4.8;
  const totalReviews = 124;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        <Button variant="outline">Write a Review</Button>
      </div>

      {/* Rating Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="text-4xl font-bold mb-2">{averageRating}</div>
          <div className="flex justify-center mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.floor(averageRating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <div className="text-muted-foreground">
            Based on {totalReviews} reviews
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="space-y-2">
            {ratingDistribution.map((rating) => (
              <div key={rating.stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm">{rating.stars}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <Progress value={rating.percentage} className="flex-1" />
                <span className="text-sm text-muted-foreground w-12">
                  {rating.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter and Sort */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Filter by rating:</span>
          <div className="flex gap-1">
            <Button
              variant={filterRating === null ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterRating(null)}
            >
              All
            </Button>
            {[5, 4, 3, 2, 1].map((rating) => (
              <Button
                key={rating}
                variant={filterRating === rating ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterRating(rating)}
              >
                {rating}★
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {mockReviews.map((review) => (
          <Card key={review.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium">{review.user}</span>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Verified Purchase
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {review.date}
                    </span>
                  </div>
                  <h3 className="font-semibold">{review.title}</h3>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{review.content}</p>

              {review.images && (
                <div className="flex gap-2 mb-4">
                  {review.images.map((image, index) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`Review image ${index + 1}`}
                      className="w-20 h-20 object-cover rounded-lg border"
                    />
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Was this helpful?
                </span>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    {review.helpful}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ThumbsDown className="h-4 w-4 mr-1" />
                    {review.notHelpful}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline">Load More Reviews</Button>
      </div>
    </div>
  );
}
