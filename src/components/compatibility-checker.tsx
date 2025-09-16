import { memo, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";
import type { BuildComponent } from "./pc-builder";

interface CompatibilityCheckerProps {
  build: Record<string, BuildComponent>;
}

interface CompatibilityIssue {
  type: "error" | "warning" | "info";
  title: string;
  description: string;
  components: string[];
}

export const CompatibilityChecker = memo(
  ({ build }: CompatibilityCheckerProps) => {
    const issues = useMemo((): CompatibilityIssue[] => {
      const issues: CompatibilityIssue[] = [];

      const cpu = build.cpu?.component;
      const motherboard = build.motherboard?.component;
      const memory = build.memory?.component;
      const gpu = build.gpu?.component;
      const psu = build.psu?.component;
      const pcCase = build.case?.component;
      const cooling = build.cooling?.component;

      // CPU and Motherboard socket compatibility
      if (cpu && motherboard) {
        if (cpu.socket !== motherboard.socket) {
          issues.push({
            type: "error",
            title: "Socket Incompatibility",
            description: `CPU socket ${cpu.socket} is not compatible with motherboard socket ${motherboard.socket}`,
            components: ["cpu", "motherboard"],
          });
        }
      }

      // Memory and Motherboard compatibility
      if (memory && motherboard) {
        if (memory.memoryType !== motherboard.memoryType) {
          issues.push({
            type: "error",
            title: "Memory Type Mismatch",
            description: `${memory.memoryType} memory is not compatible with ${motherboard.memoryType} motherboard`,
            components: ["memory", "motherboard"],
          });
        }
      }

      // Power Supply wattage check
      if (psu && (cpu || gpu)) {
        const totalPowerDraw =
          (cpu?.powerConsumption || 0) + (gpu?.powerConsumption || 0) + 100; // Base system power
        const psuWattage = Number.parseInt(psu.specs.wattage) || 0;

        if (totalPowerDraw > psuWattage * 0.8) {
          // 80% rule
          issues.push({
            type: "warning",
            title: "Insufficient Power Supply",
            description: `System may draw ${totalPowerDraw}W but PSU only provides ${psuWattage}W. Recommend 20% headroom.`,
            components: ["psu", "cpu", "gpu"],
          });
        }
      }

      // Case and motherboard form factor
      if (pcCase && motherboard) {
        const caseSupports = pcCase.specs.formFactor?.split(", ") || [];
        if (!caseSupports.includes(motherboard.formFactor || "")) {
          issues.push({
            type: "error",
            title: "Form Factor Incompatibility",
            description: `Case supports ${pcCase.specs.formFactor} but motherboard is ${motherboard.formFactor}`,
            components: ["case", "motherboard"],
          });
        }
      }

      // CPU Cooler compatibility
      if (cooling && cpu) {
        const coolerSockets = cooling.specs.socket?.split(", ") || [];
        if (!coolerSockets.includes(cpu.socket || "")) {
          issues.push({
            type: "warning",
            title: "Cooler Socket Compatibility",
            description: `CPU cooler may not support ${cpu.socket} socket. Check mounting hardware.`,
            components: ["cooling", "cpu"],
          });
        }
      }

      // Performance bottleneck warnings
      if (cpu && gpu) {
        const cpuPrice = cpu.price;
        const gpuPrice = gpu.price;

        if (gpuPrice > cpuPrice * 2) {
          issues.push({
            type: "info",
            title: "Potential CPU Bottleneck",
            description:
              "Your GPU is significantly more powerful than your CPU. Consider upgrading CPU for balanced performance.",
            components: ["cpu", "gpu"],
          });
        } else if (cpuPrice > gpuPrice * 2) {
          issues.push({
            type: "info",
            title: "GPU May Limit Performance",
            description:
              "Your CPU is significantly more powerful than your GPU. Consider upgrading GPU for better gaming performance.",
            components: ["cpu", "gpu"],
          });
        }
      }

      return issues;
    }, [build]);
    const errors = issues.filter((issue) => issue.type === "error");
    const warnings = issues.filter((issue) => issue.type === "warning");
    const infos = issues.filter((issue) => issue.type === "info");

    const getIcon = (type: string) => {
      switch (type) {
        case "error":
          return <XCircle className="h-5 w-5 text-red-500" />;
        case "warning":
          return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
        case "info":
          return <Info className="h-5 w-5 text-blue-500" />;
        default:
          return <CheckCircle className="h-5 w-5 text-green-500" />;
      }
    };

    const getAlertVariant = (type: string) => {
      switch (type) {
        case "error":
          return "destructive" as const;
        case "warning":
          return "default" as const;
        default:
          return "default" as const;
      }
    };

    return (
      <div className="space-y-6">
        {/* Compatibility Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {issues.length === 0 ? (
                <CheckCircle className="h-6 w-6 text-green-500" />
              ) : errors.length > 0 ? (
                <XCircle className="h-6 w-6 text-red-500" />
              ) : (
                <AlertTriangle className="h-6 w-6 text-yellow-500" />
              )}
              Compatibility Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            {issues.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-500" />
                <h3 className="text-xl font-semibold mb-2">
                  All Components Compatible!
                </h3>
                <p className="text-muted-foreground">
                  Your selected components work well together with no
                  compatibility issues detected.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-red-500">
                      {errors.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Errors</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-500">
                      {warnings.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Warnings
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-500">
                      {infos.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Info</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Issues List */}
        {issues.length > 0 && (
          <div className="space-y-4">
            {issues.map((issue, index) => (
              <Alert key={index} variant={getAlertVariant(issue.type)}>
                <div className="flex items-start gap-3">
                  {getIcon(issue.type)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{issue.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {issue.type.toUpperCase()}
                      </Badge>
                    </div>
                    <AlertDescription className="mb-3">
                      {issue.description}
                    </AlertDescription>
                    <div className="flex flex-wrap gap-1">
                      {issue.components.map((component) => (
                        <Badge
                          key={component}
                          variant="secondary"
                          className="text-xs capitalize"
                        >
                          {component}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Alert>
            ))}
          </div>
        )}

        {/* Compatibility Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Compatibility Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm space-y-2">
              <p>
                • <strong>CPU & Motherboard:</strong> Must have matching socket
                types (LGA1700, AM5, etc.)
              </p>
              <p>
                • <strong>Memory & Motherboard:</strong> Memory type (DDR4/DDR5)
                must match motherboard support
              </p>
              <p>
                • <strong>Power Supply:</strong> Should provide 20% more wattage
                than total system power draw
              </p>
              <p>
                • <strong>Case & Motherboard:</strong> Case must support
                motherboard form factor (ATX, mATX, etc.)
              </p>
              <p>
                • <strong>CPU Cooler:</strong> Must support CPU socket and fit
                within case height limits
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
);

CompatibilityChecker.displayName = "CompatibilityChecker";
