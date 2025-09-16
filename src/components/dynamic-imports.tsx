/**
 * Dynamic imports for performance optimization
 * Lazy load heavy components to reduce initial bundle size
 */

import dynamic from "next/dynamic";
import React, { ComponentType } from "react";

// Loading component for better UX
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const LoadingSkeleton = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse bg-muted rounded ${className}`}></div>
);

// Heavy components that should be lazy loaded
// Note: These components are commented out as they don't exist yet
// Uncomment and implement when needed

// export const PCBuilder = dynamic(() => import('./pc-builder').then(mod => ({ default: mod.PCBuilder })), {
//   loading: () => <LoadingSpinner />,
//   ssr: false, // Disable SSR for interactive components
// });

// export const CompatibilityChecker = dynamic(() => import('./compatibility-checker').then(mod => ({ default: mod.CompatibilityChecker })), {
//   loading: () => <LoadingSkeleton className="h-96 w-full" />,
// });

// export const PerformanceEstimator = dynamic(() => import('./performance-estimator').then(mod => ({ default: mod.PerformanceEstimator })), {
//   loading: () => <LoadingSkeleton className="h-80 w-full" />,
// });

// export const ProductComparison = dynamic(() => import('./product-comparison').then(mod => ({ default: mod.ProductComparison })), {
//   loading: () => <LoadingSkeleton className="h-96 w-full" />,
// });

export const ShoppingCart = dynamic(
  () =>
    import("./shopping-cart").then((mod) => ({ default: mod.ShoppingCart })),
  {
    loading: () => <LoadingSkeleton className="h-64 w-full" />,
  }
);

export const UserProfile = dynamic(
  () => import("./user-profile").then((mod) => ({ default: mod.UserProfile })),
  {
    loading: () => <LoadingSkeleton className="h-96 w-full" />,
  }
);

export const AdminDashboard = dynamic(
  () =>
    import("./admin-dashboard").then((mod) => ({
      default: mod.AdminDashboard,
    })),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

export const UserManagement = dynamic(
  () =>
    import("./user-management").then((mod) => ({
      default: mod.UserManagement,
    })),
  {
    loading: () => <LoadingSkeleton className="h-96 w-full" />,
    ssr: false,
  }
);

// Chart components (heavy libraries)
export const Charts = {
  LineChart: dynamic(
    () => import("recharts").then((mod) => ({ default: mod.LineChart })),
    {
      loading: () => <LoadingSkeleton className="h-64 w-full" />,
      ssr: false,
    }
  ),
  BarChart: dynamic(
    () => import("recharts").then((mod) => ({ default: mod.BarChart })),
    {
      loading: () => <LoadingSkeleton className="h-64 w-full" />,
      ssr: false,
    }
  ),
  PieChart: dynamic(
    () => import("recharts").then((mod) => ({ default: mod.PieChart })),
    {
      loading: () => <LoadingSkeleton className="h-64 w-full" />,
      ssr: false,
    }
  ),
};

// Modal components (only load when needed)
// Commented out until components are implemented
// export const ProductModal = dynamic(
//   () =>
//     import("./product-modal").then((mod) => ({ default: mod.ProductModal })),
//   {
//     loading: () => <LoadingSpinner />,
//     ssr: false,
//   }
// );

// export const CheckoutModal = dynamic(
//   () =>
//     import("./checkout-modal").then((mod) => ({ default: mod.CheckoutModal })),
//   {
//     loading: () => <LoadingSpinner />,
//     ssr: false,
//   }
// );

// Advanced features - commented out until implemented
// export const AIRecommendations = dynamic(
//   () =>
//     import("./ai-recommendations").then((mod) => ({
//       default: mod.AIRecommendations,
//     })),
//   {
//     loading: () => <LoadingSkeleton className="h-48 w-full" />,
//     ssr: false,
//   }
// );

// export const VirtualAssistant = dynamic(
//   () =>
//     import("./virtual-assistant").then((mod) => ({
//       default: mod.VirtualAssistant,
//     })),
//   {
//     loading: () => <LoadingSpinner />,
//     ssr: false,
//   }
// );

// Utility function to create dynamic component with custom loading
export const createDynamicComponent = <T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  options: {
    loading?: ComponentType;
    ssr?: boolean;
    loadingClassName?: string;
  } = {}
) => {
  const { loading, ssr = true, loadingClassName = "h-32 w-full" } = options;

  return dynamic(importFn, {
    loading: loading
      ? () => React.createElement(loading)
      : () => <LoadingSkeleton className={loadingClassName} />,
    ssr,
  });
};

// Performance monitoring wrapper
export const withPerformanceMonitoring = <P extends object>(
  Component: ComponentType<P>,
  componentName: string
) => {
  return (props: P) => {
    // In development, log render times
    if (process.env.NODE_ENV === "development") {
      const startTime = performance.now();

      // Use useEffect to log after render
      import("react").then(({ useEffect }) => {
        useEffect(() => {
          const endTime = performance.now();
          console.log(`${componentName} render time: ${endTime - startTime}ms`);
        });
      });
    }

    return <Component {...props} />;
  };
};

export default {
  // Only export components that actually exist
  ShoppingCart,
  UserProfile,
  AdminDashboard,
  UserManagement,
  Charts,
  createDynamicComponent,
  withPerformanceMonitoring,
};
