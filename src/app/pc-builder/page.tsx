import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import dynamic from "next/dynamic";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Lazy load heavy PC Builder component
const PCBuilder = dynamic(
  () =>
    import("@/components/pc-builder").then((mod) => ({
      default: mod.PCBuilder,
    })),
  {
    loading: () => (
      <div className="min-h-[600px] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading PC Builder...</p>
        </div>
      </div>
    ),
  }
);

export default function PCBuilderPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container py-6">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>PC Builder</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">PC Builder</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Build your dream PC with our intelligent compatibility checker and
              performance estimator
            </p>
          </div>

          {/* PC Builder Component */}
          <PCBuilder />
        </div>
      </main>

      <Footer />
    </div>
  );
}
