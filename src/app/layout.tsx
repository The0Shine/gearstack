import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// import { Analytics } from "@vercel/analytics/next"; // Disabled to prevent chunk loading errors
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";
import { Toaster } from "@/components/ui/toaster";
import { MinimalErrorBoundary } from "@/components/minimal-error-boundary";
import {
  ChunkErrorHandler,
  ChunkErrorBoundary,
} from "@/components/chunk-error-handler";
// import { RealTimePerformanceMonitor } from "@/components/real-time-performance-monitor";

import { Suspense } from "react";
import "./globals.css";
import "../styles/critical.css";

// Removed PerformanceMonitor to reduce bundle size

export const metadata: Metadata = {
  title: "GearStack - PC Components & Electronics",
  description:
    "Your ultimate destination for PC components, electronics, and custom PC builds",
  generator: "v0.app",
  other: {
    // Resource hints for better performance
    "dns-prefetch": "//fonts.googleapis.com",
    preconnect: "//fonts.gstatic.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Critical font preloading for LCP optimization */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        {/* DISABLED: Web fonts causing LCP blocking */}
        {/*
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        */}

        {/* Resource hints for better performance */}
        <link rel="prefetch" href="/placeholder.svg" />

        {/* Critical CSS inlined for fastest LCP */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
            /* Critical above-the-fold styles */
            .hero-section {
              min-height: 60vh;
              padding: 5rem 0;
              display: flex;
              align-items: center;
              justify-content: center;
              background: linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--muted)) 100%);
            }
            /* Remove duplicate hero-title - already defined above */
            .hero-subtitle {
              font-size: clamp(1rem, 2.5vw, 1.25rem);
              color: hsl(var(--muted-foreground));
              margin-bottom: 2rem;
              text-align: center;
              max-width: 48rem;
              margin-left: auto;
              margin-right: auto;
              min-height: 3rem;
              line-height: 1.5;
            }
            .header { min-height: 4rem; }
            .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
            .card { min-height: 300px; }
            .image-container { aspect-ratio: 4/3; }
            .loading-skeleton { animation: pulse 2s infinite; }
            @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
            /* IMMEDIATE SYSTEM FONTS - No web font blocking */
            body {
              font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              font-synthesis: none;
              text-rendering: optimizeSpeed;
            }

            /* Hero title with system fonts for instant LCP */
            .hero-title {
              font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              font-size: clamp(2rem, 5vw, 4rem);
              font-weight: 700;
              line-height: 1.1;
              margin-bottom: 1.5rem;
              text-align: center;
              min-height: 4rem;
              /* Force immediate rendering */
              font-display: block;
              contain: layout style paint;
            }
          `,
          }}
        />
      </head>
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          }
        >
          <ChunkErrorBoundary>
            <MinimalErrorBoundary>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                <AuthProvider>
                  <CartProvider>
                    {children}
                    <Toaster />
                    <ChunkErrorHandler />
                  </CartProvider>
                </AuthProvider>
              </ThemeProvider>
            </MinimalErrorBoundary>
          </ChunkErrorBoundary>
        </Suspense>
        {/* Disabled heavy components to reduce bundle size */}
        {/* <PerformanceMonitor /> */}
        {/* <Analytics /> */}
        {/* Web Vitals Monitoring */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            if (typeof window !== 'undefined') {
              // Simple Web Vitals monitoring
              function measureWebVitals() {
                // Measure LCP
                if ('PerformanceObserver' in window) {
                  try {
                    const lcpObserver = new PerformanceObserver((list) => {
                      const entries = list.getEntries();
                      const lastEntry = entries[entries.length - 1];
                      if (lastEntry) {
                        const lcp = lastEntry.startTime;
                        const rating = lcp <= 2500 ? 'good' : lcp <= 4000 ? 'needs-improvement' : 'poor';
                        console.log('%cLCP: ' + Math.round(lcp) + 'ms (' + rating + ')',
                          'color: ' + (rating === 'good' ? '#0cce6b' : rating === 'needs-improvement' ? '#ffa400' : '#ff4e42') + '; font-weight: bold;');
                      }
                    });
                    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

                    // Measure CLS
                    let clsValue = 0;
                    const clsObserver = new PerformanceObserver((list) => {
                      const entries = list.getEntries();
                      entries.forEach((entry) => {
                        if (!entry.hadRecentInput) {
                          clsValue += entry.value;
                        }
                      });
                      const rating = clsValue <= 0.1 ? 'good' : clsValue <= 0.25 ? 'needs-improvement' : 'poor';
                      console.log('%cCLS: ' + clsValue.toFixed(3) + ' (' + rating + ')',
                        'color: ' + (rating === 'good' ? '#0cce6b' : rating === 'needs-improvement' ? '#ffa400' : '#ff4e42') + '; font-weight: bold;');
                    });
                    clsObserver.observe({ type: 'layout-shift', buffered: true });
                  } catch (e) {
                    console.warn('Web Vitals measurement failed:', e);
                  }
                }
              }

              if (document.readyState === 'complete') {
                measureWebVitals();
              } else {
                window.addEventListener('load', measureWebVitals);
              }
            }
          `,
          }}
        />
      </body>
    </html>
  );
}
