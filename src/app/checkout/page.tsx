import type { Metadata } from "next";
import dynamic from "next/dynamic";

// Lazy load heavy Checkout component
const CheckoutProcess = dynamic(
  () =>
    import("@/components/checkout-process").then((mod) => ({
      default: mod.CheckoutProcess,
    })),
  {
    loading: () => (
      <div className="min-h-screen bg-muted/10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading Checkout...</p>
        </div>
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Checkout - TechHub",
  description: "Complete your purchase securely",
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-muted/10">
      <CheckoutProcess />
    </div>
  );
}
