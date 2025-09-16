"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import dynamic from "next/dynamic";

// Lazy load heavy sub-components
const ComponentSelector = dynamic(
  () =>
    import("./component-selector").then((mod) => ({
      default: mod.ComponentSelector,
    })),
  {
    loading: () => <div className="h-32 animate-pulse bg-muted rounded-lg" />,
  }
);

const BuildSummary = dynamic(
  () =>
    import("./build-summary").then((mod) => ({ default: mod.BuildSummary })),
  {
    loading: () => <div className="h-64 animate-pulse bg-muted rounded-lg" />,
  }
);

const CompatibilityChecker = dynamic(
  () =>
    import("./compatibility-checker").then((mod) => ({
      default: mod.CompatibilityChecker,
    })),
  {
    loading: () => <div className="h-48 animate-pulse bg-muted rounded-lg" />,
  }
);

const PerformanceEstimator = dynamic(
  () =>
    import("./performance-estimator").then((mod) => ({
      default: mod.PerformanceEstimator,
    })),
  {
    loading: () => <div className="h-48 animate-pulse bg-muted rounded-lg" />,
  }
);

const SavedBuilds = dynamic(
  () => import("./saved-builds").then((mod) => ({ default: mod.SavedBuilds })),
  {
    loading: () => <div className="h-48 animate-pulse bg-muted rounded-lg" />,
  }
);
import {
  Cpu,
  Monitor,
  MemoryStick,
  HardDrive,
  Zap,
  Box,
  Fan,
  Clapperboard as Motherboard,
  Save,
  Share2,
  RotateCcw,
  Lightbulb,
} from "lucide-react";

export interface Component {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  specs: Record<string, string>;
  category: string;
  socket?: string;
  memoryType?: string;
  powerConsumption?: number;
  formFactor?: string;
}

export interface BuildComponent {
  type: string;
  component: Component | null;
  required: boolean;
}

const componentTypes = [
  { id: "cpu", name: "Processor", icon: Cpu, required: true },
  { id: "motherboard", name: "Motherboard", icon: Motherboard, required: true },
  { id: "memory", name: "Memory", icon: MemoryStick, required: true },
  { id: "gpu", name: "Graphics Card", icon: Monitor, required: false },
  { id: "storage", name: "Storage", icon: HardDrive, required: true },
  { id: "psu", name: "Power Supply", icon: Zap, required: true },
  { id: "case", name: "Case", icon: Box, required: true },
  { id: "cooling", name: "CPU Cooler", icon: Fan, required: true },
];

// Mock components data
const mockComponents: Record<string, Component[]> = {
  cpu: [
    {
      id: 1,
      name: "Intel Core i7-13700K",
      brand: "Intel",
      price: 12500000,
      image: "/placeholder.svg",
      category: "cpu",
      socket: "LGA1700",
      powerConsumption: 125,
      specs: {
        cores: "16",
        threads: "24",
        baseClock: "3.4 GHz",
        boostClock: "5.4 GHz",
        socket: "LGA1700",
        tdp: "125W",
      },
    },
    {
      id: 2,
      name: "AMD Ryzen 7 7700X",
      brand: "AMD",
      price: 10800000,
      image: "/placeholder.svg",
      category: "cpu",
      socket: "AM5",
      powerConsumption: 105,
      specs: {
        cores: "8",
        threads: "16",
        baseClock: "4.5 GHz",
        boostClock: "5.4 GHz",
        socket: "AM5",
        tdp: "105W",
      },
    },
  ],
  motherboard: [
    {
      id: 3,
      name: "ASUS ROG Strix Z790-E",
      brand: "ASUS",
      price: 12000000,
      image: "/placeholder.svg",
      category: "motherboard",
      socket: "LGA1700",
      memoryType: "DDR5",
      formFactor: "ATX",
      specs: {
        socket: "LGA1700",
        chipset: "Z790",
        memoryType: "DDR5",
        maxMemory: "128GB",
        formFactor: "ATX",
        pciSlots: "4x PCIe 5.0",
      },
    },
    {
      id: 4,
      name: "MSI B650 TOMAHAWK",
      brand: "MSI",
      price: 6500000,
      image: "/placeholder.svg",
      category: "motherboard",
      socket: "AM5",
      memoryType: "DDR5",
      formFactor: "ATX",
      specs: {
        socket: "AM5",
        chipset: "B650",
        memoryType: "DDR5",
        maxMemory: "128GB",
        formFactor: "ATX",
        pciSlots: "3x PCIe 4.0",
      },
    },
  ],
  memory: [
    {
      id: 5,
      name: "Corsair Vengeance DDR5-5600 32GB",
      brand: "Corsair",
      price: 3200000,
      image: "/placeholder.svg",
      category: "memory",
      memoryType: "DDR5",
      powerConsumption: 10,
      specs: {
        capacity: "32GB",
        speed: "5600MHz",
        type: "DDR5",
        latency: "CL36",
        voltage: "1.25V",
      },
    },
  ],
  gpu: [
    {
      id: 6,
      name: "NVIDIA GeForce RTX 4070",
      brand: "NVIDIA",
      price: 18500000,
      image: "/placeholder.svg",
      category: "gpu",
      powerConsumption: 200,
      specs: {
        memory: "12GB GDDR6X",
        baseClock: "1920 MHz",
        boostClock: "2475 MHz",
        interface: "PCIe 4.0 x16",
        powerConnector: "8-pin",
        tdp: "200W",
      },
    },
  ],
  storage: [
    {
      id: 7,
      name: "Samsung 980 PRO 2TB",
      brand: "Samsung",
      price: 4800000,
      image: "/placeholder.svg",
      category: "storage",
      powerConsumption: 7,
      specs: {
        capacity: "2TB",
        interface: "NVMe PCIe 4.0",
        readSpeed: "7000 MB/s",
        writeSpeed: "6900 MB/s",
        formFactor: "M.2 2280",
      },
    },
  ],
  psu: [
    {
      id: 8,
      name: "Corsair RM850x 850W",
      brand: "Corsair",
      price: 3800000,
      image: "/corsair-psu.jpg",
      category: "psu",
      specs: {
        wattage: "850W",
        efficiency: "80+ Gold",
        modular: "Fully Modular",
        warranty: "10 Years",
      },
    },
  ],
  case: [
    {
      id: 9,
      name: "Fractal Design Define 7",
      brand: "Fractal Design",
      price: 4200000,
      image: "/fractal-case.jpg",
      category: "case",
      formFactor: "ATX",
      specs: {
        formFactor: "ATX, mATX, Mini-ITX",
        maxGpuLength: "440mm",
        maxCpuCooler: "185mm",
        frontPorts: "2x USB 3.0, 1x USB-C",
      },
    },
  ],
  cooling: [
    {
      id: 10,
      name: "Noctua NH-D15",
      brand: "Noctua",
      price: 2800000,
      image: "/noctua-cooler.jpg",
      category: "cooling",
      specs: {
        type: "Air Cooler",
        height: "165mm",
        socket: "LGA1700, AM5, AM4",
        fans: "2x 140mm",
      },
    },
  ],
};

export function PCBuilder() {
  const [build, setBuild] = useState<Record<string, BuildComponent>>(() => {
    const initialBuild: Record<string, BuildComponent> = {};
    componentTypes.forEach((type) => {
      initialBuild[type.id] = {
        type: type.id,
        component: null,
        required: type.required,
      };
    });
    return initialBuild;
  });

  const [activeTab, setActiveTab] = useState("builder");
  const [buildName, setBuildName] = useState("My Custom Build");

  const selectComponent = (componentType: string, component: Component) => {
    setBuild((prev) => ({
      ...prev,
      [componentType]: {
        ...prev[componentType],
        component,
      },
    }));
  };

  const removeComponent = (componentType: string) => {
    setBuild((prev) => ({
      ...prev,
      [componentType]: {
        ...prev[componentType],
        component: null,
      },
    }));
  };

  const clearBuild = () => {
    const clearedBuild: Record<string, BuildComponent> = {};
    componentTypes.forEach((type) => {
      clearedBuild[type.id] = {
        type: type.id,
        component: null,
        required: type.required,
      };
    });
    setBuild(clearedBuild);
  };

  const getTotalPrice = () => {
    return Object.values(build).reduce((total, item) => {
      return total + (item.component?.price || 0);
    }, 0);
  };

  const getSelectedComponents = () => {
    return Object.values(build).filter((item) => item.component !== null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="space-y-8">
      {/* Build Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{buildName}</CardTitle>
              <p className="text-muted-foreground">
                {getSelectedComponents().length} of {componentTypes.length}{" "}
                components selected
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-lg px-3 py-1">
                {formatPrice(getTotalPrice())}
              </Badge>
              <Button variant="outline" size="sm" onClick={clearBuild}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Clear
              </Button>
              <Button variant="outline" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Builder Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="builder">Builder</TabsTrigger>
          <TabsTrigger value="compatibility">Compatibility</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="saved">Saved Builds</TabsTrigger>
        </TabsList>

        <TabsContent value="builder" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Component Selection */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Click on components to select them. Required components are
                  marked with a red asterisk.
                </span>
              </div>

              {componentTypes.map((type) => {
                const Icon = type.icon;
                const selectedComponent = build[type.id]?.component;

                return (
                  <Card key={type.id} className="relative">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Icon className="h-5 w-5" />
                        {type.name}
                        {type.required && (
                          <span className="text-red-500">*</span>
                        )}
                        {selectedComponent && (
                          <Badge variant="secondary" className="ml-auto">
                            Selected
                          </Badge>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedComponent ? (
                        <div className="flex items-center gap-4 p-4 border rounded-lg">
                          <img
                            src={selectedComponent.image || "/placeholder.svg"}
                            alt={selectedComponent.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold">
                              {selectedComponent.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {selectedComponent.brand}
                            </p>
                            <p className="text-lg font-bold text-primary">
                              {formatPrice(selectedComponent.price)}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <ComponentSelector
                              componentType={type.id}
                              components={mockComponents[type.id] || []}
                              onSelect={selectComponent}
                              selectedComponent={selectedComponent}
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeComponent(type.id)}
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Icon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-muted-foreground mb-4">
                            No {type.name.toLowerCase()} selected
                          </p>
                          <ComponentSelector
                            componentType={type.id}
                            components={mockComponents[type.id] || []}
                            onSelect={selectComponent}
                            selectedComponent={null}
                          />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Build Summary */}
            <div className="lg:col-span-1">
              <BuildSummary build={build} totalPrice={getTotalPrice()} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="compatibility">
          <CompatibilityChecker build={build} />
        </TabsContent>

        <TabsContent value="performance">
          <PerformanceEstimator build={build} />
        </TabsContent>

        <TabsContent value="saved">
          <SavedBuilds />
        </TabsContent>
      </Tabs>
    </div>
  );
}
