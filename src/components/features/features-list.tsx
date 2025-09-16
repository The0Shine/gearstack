/**
 * Features List Component for GearStack Homepage
 * Displays key features and benefits of the platform
 */

import { Shield, TrendingUp, Wrench, LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FeaturesListProps {
  features?: Feature[];
  title?: string;
  subtitle?: string;
}

/**
 * Default features for GearStack platform
 */
const defaultFeatures: Feature[] = [
  {
    icon: Shield,
    title: "Warranty Protection",
    description: "Up to 3 years warranty on all products",
  },
  {
    icon: TrendingUp,
    title: "Price Tracking",
    description: "AI-powered price alerts and predictions",
  },
  {
    icon: Wrench,
    title: "PC Builder Tool",
    description: "Compatible component recommendations",
  },
];

/**
 * Feature item component for displaying individual features
 */
function FeatureItem({ feature }: { feature: Feature }) {
  const Icon = feature.icon;

  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
      <p className="text-muted-foreground">{feature.description}</p>
    </div>
  );
}

/**
 * Features list section with customizable content
 */
export function FeaturesList({
  features = defaultFeatures,
  title = "Why Choose GearStack?",
  subtitle = "We provide more than just products - we deliver a complete tech experience",
}: FeaturesListProps) {
  if (!features || features.length === 0) {
    return null;
  }

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureItem key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
