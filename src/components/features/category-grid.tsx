/**
 * Category Grid Component for GearStack Homepage
 * Displays product categories in a responsive grid layout
 */

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Cpu, Monitor, Gamepad2, Wrench } from "lucide-react";
import Link from "next/link";
import type { ProductCategory } from "@/types";

interface CategoryGridProps {
  categories: ProductCategory[];
  title?: string;
  subtitle?: string;
}

/**
 * Icon mapping for category icons
 * Maps string icon names to actual Lucide React components
 */
const iconMap = {
  Cpu,
  Monitor,
  Gamepad2,
  Wrench,
} as const;

/**
 * Category card component for displaying individual categories
 */
function CategoryCard({ category }: { category: ProductCategory }) {
  // Use the icon component directly from category
  const IconComponent = category.icon || Cpu; // Default fallback icon

  return (
    <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <IconComponent className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="group-hover:text-primary transition-colors">
          {category.name}
        </CardTitle>
        <CardDescription>{category.description}</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-sm text-muted-foreground mb-4">{category.count}</p>
        <Button variant="outline" size="sm" asChild>
          <Link href={category.href}>Explore</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

/**
 * Category grid section with customizable content
 */
export function CategoryGrid({
  categories,
  title = "Shop by Category",
  subtitle = "Find exactly what you need from our comprehensive selection of PC components and accessories",
}: CategoryGridProps) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
