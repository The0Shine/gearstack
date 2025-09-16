/** @type {import('next').NextConfig} */
const nextConfig = {
  // Simple webpack config - minimal optimization
  webpack: (config) => {
    // Basic tree shaking only
    config.optimization.sideEffects = false;

    return config;
  },

  // Performance optimizations - minimal packages only
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-toast", // Keep toast - complex to replace
      "@radix-ui/react-checkbox", // Keep checkbox - simple component
      "@radix-ui/react-tabs", // Keep tabs - complex to replace
      "@radix-ui/react-slot", // Keep slot - utility component
      "@radix-ui/react-label", // Keep label - simple component
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
    ],
    // Enable turbo for faster builds
    turbo: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
    },
  },

  // Image optimization
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Headers for better caching
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // Redirects for port conflicts
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "localhost:3000",
          },
        ],
        destination: "http://localhost:3001/:path*",
        permanent: false,
      },
    ];
  },

  // Reduce bundle size
  poweredByHeader: false,
  reactStrictMode: true,

  // Output configuration
  output: "standalone",

  // Disable source maps in production for smaller bundles
  productionBrowserSourceMaps: false,
};

module.exports = nextConfig;
