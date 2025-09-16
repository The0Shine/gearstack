/**
 * Hero Section Component for GearStack Homepage
 * Optimized for LCP performance with critical CSS and preloading
 */

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { memo } from "react";
import { OptimizedP } from "@/components/optimized-text";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

/**
 * Hero section component optimized for LCP performance
 * Uses inline critical styles and fixed dimensions
 */
export const HeroSection = memo(
  ({
    title = "Build Your Dream PC with GearStack",
    subtitle = "Discover the latest PC components, get AI-powered recommendations, and build the perfect system for gaming, work, or content creation.",
    primaryButtonText = "Start Building",
    primaryButtonHref = "/pc-builder",
    secondaryButtonText = "Browse Products",
    secondaryButtonHref = "/products",
  }: HeroSectionProps) => {
    return (
      <section
        className="hero-section"
        style={{
          minHeight: "60vh",
          padding: "5rem 0",
          background:
            "linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--muted)) 100%)",
          // Critical styles inlined for immediate rendering
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="container"
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h1
              className="hero-title"
              style={{
                // CRITICAL: System fonts for immediate LCP
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: "clamp(2rem, 5vw, 4rem)",
                fontWeight: "700",
                lineHeight: "1.1",
                marginBottom: "1.5rem",
                textAlign: "center",
                // Prevent layout shift
                minHeight: "4rem",
                // Force immediate rendering
                contain: "layout style paint",
                // Optimize text rendering
                textRendering: "optimizeSpeed",
                fontSynthesis: "none",
              }}
            >
              {title.split("GearStack")[0]}
              <span style={{ color: "hsl(var(--primary))" }}>GearStack</span>
              {title.split("GearStack")[1]}
            </h1>
            <OptimizedP
              className="hero-subtitle"
              priority
              style={{
                fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                color: "hsl(var(--muted-foreground))",
                marginBottom: "2rem",
                textAlign: "center",
                maxWidth: "48rem",
                marginLeft: "auto",
                marginRight: "auto",
                // Prevent layout shift
                minHeight: "3rem",
                lineHeight: "1.5",
              }}
            >
              {subtitle}
            </OptimizedP>
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              style={{ minHeight: "3rem" }} // Prevent layout shift
            >
              <Button size="lg" asChild className="btn btn-primary btn-lg">
                <Link href={primaryButtonHref}>
                  {primaryButtonText} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="btn btn-outline btn-lg"
              >
                <Link href={secondaryButtonHref}>{secondaryButtonText}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

HeroSection.displayName = "HeroSection";
