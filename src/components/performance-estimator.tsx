import { memo, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Gauge, Gamepad2, Monitor, Cpu, Zap } from "lucide-react";
import type { BuildComponent } from "./pc-builder";

interface PerformanceEstimatorProps {
  build: Record<string, BuildComponent>;
}

export const PerformanceEstimator = memo(
  ({ build }: PerformanceEstimatorProps) => {
    const performance = useMemo(() => {
      const cpu = build.cpu?.component;
      const gpu = build.gpu?.component;
      const memory = build.memory?.component;
      const storage = build.storage?.component;

      // Base performance calculations (simplified)
      let gamingScore = 0;
      let workstationScore = 0;
      let overallScore = 0;

      // CPU contribution
      if (cpu) {
        const cpuScore = Math.min((cpu.price / 15000000) * 100, 100);
        workstationScore += cpuScore * 0.6;
        gamingScore += cpuScore * 0.3;
      }

      // GPU contribution
      if (gpu) {
        const gpuScore = Math.min((gpu.price / 25000000) * 100, 100);
        gamingScore += gpuScore * 0.6;
        workstationScore += gpuScore * 0.3;
      } else {
        // Integrated graphics penalty
        gamingScore *= 0.3;
      }

      // Memory contribution
      if (memory) {
        const memoryBonus = memory.memoryType === "DDR5" ? 10 : 5;
        gamingScore += memoryBonus;
        workstationScore += memoryBonus;
      }

      // Storage contribution
      if (storage) {
        const storageBonus = storage.specs.interface?.includes("NVMe") ? 10 : 5;
        workstationScore += storageBonus;
        gamingScore += storageBonus * 0.5;
      }

      overallScore = (gamingScore + workstationScore) / 2;

      return {
        gaming: Math.min(Math.round(gamingScore), 100),
        workstation: Math.min(Math.round(workstationScore), 100),
        overall: Math.min(Math.round(overallScore), 100),
      };
    }, [build]);

    const gamePerformance = useMemo(() => {
      const gpu = build.gpu?.component;
      const cpu = build.cpu?.component;

      if (!gpu || !cpu) {
        return [
          {
            game: "Cyberpunk 2077",
            fps: "N/A",
            settings: "High",
            resolution: "1080p",
          },
          {
            game: "Call of Duty",
            fps: "N/A",
            settings: "High",
            resolution: "1080p",
          },
          {
            game: "Fortnite",
            fps: "N/A",
            settings: "Epic",
            resolution: "1080p",
          },
        ];
      }

      // Simplified FPS estimation based on component prices
      const performanceMultiplier = (gpu.price + cpu.price) / 30000000;

      return [
        {
          game: "Cyberpunk 2077",
          fps: Math.round(60 * performanceMultiplier).toString(),
          settings: "High",
          resolution: "1080p",
        },
        {
          game: "Call of Duty",
          fps: Math.round(120 * performanceMultiplier).toString(),
          settings: "High",
          resolution: "1080p",
        },
        {
          game: "Fortnite",
          fps: Math.round(144 * performanceMultiplier).toString(),
          settings: "Epic",
          resolution: "1080p",
        },
      ];
    }, [build]);

    const benchmarks = useMemo(() => {
      const cpu = build.cpu?.component;
      const gpu = build.gpu?.component;

      const cpuMultiplier = cpu ? cpu.price / 12000000 : 0;
      const gpuMultiplier = gpu ? gpu.price / 20000000 : 0.3;

      return {
        cinebench: Math.round(25000 * cpuMultiplier),
        geekbench: Math.round(15000 * cpuMultiplier),
        "3dmark": Math.round(12000 * gpuMultiplier),
        unigine: Math.round(8000 * gpuMultiplier),
      };
    }, [build]);

    const getPerformanceColor = (score: number) => {
      if (score >= 80) return "text-green-500";
      if (score >= 60) return "text-yellow-500";
      return "text-red-500";
    };

    const getPerformanceLabel = (score: number) => {
      if (score >= 90) return "Excellent";
      if (score >= 80) return "Very Good";
      if (score >= 70) return "Good";
      if (score >= 60) return "Fair";
      return "Poor";
    };

    return (
      <div className="space-y-6">
        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <Gauge className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle>Overall Score</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div
                className={`text-4xl font-bold mb-2 ${getPerformanceColor(
                  performance.overall
                )}`}
              >
                {performance.overall}
              </div>
              <Badge variant="outline">
                {getPerformanceLabel(performance.overall)}
              </Badge>
              <Progress value={performance.overall} className="mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Gamepad2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <CardTitle>Gaming</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div
                className={`text-4xl font-bold mb-2 ${getPerformanceColor(
                  performance.gaming
                )}`}
              >
                {performance.gaming}
              </div>
              <Badge variant="outline">
                {getPerformanceLabel(performance.gaming)}
              </Badge>
              <Progress value={performance.gaming} className="mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Monitor className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <CardTitle>Workstation</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div
                className={`text-4xl font-bold mb-2 ${getPerformanceColor(
                  performance.workstation
                )}`}
              >
                {performance.workstation}
              </div>
              <Badge variant="outline">
                {getPerformanceLabel(performance.workstation)}
              </Badge>
              <Progress value={performance.workstation} className="mt-4" />
            </CardContent>
          </Card>
        </div>

        {/* Gaming Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5" />
              Expected Gaming Performance (1080p)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gamePerformance.map((game, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <div className="font-semibold">{game.game}</div>
                    <div className="text-sm text-muted-foreground">
                      {game.settings} Settings • {game.resolution}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {game.fps === "N/A" ? "N/A" : `${game.fps} FPS`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Benchmark Scores */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              Estimated Benchmark Scores
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(benchmarks).map(([benchmark, score]) => (
                <div
                  key={benchmark}
                  className="text-center p-4 border rounded-lg"
                >
                  <div className="font-semibold capitalize mb-1">
                    {benchmark}
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    {score === 0 ? "N/A" : score.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Optimization Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              {performance.gaming < 70 && (
                <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                  <Gamepad2 className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <div>
                    <strong>Gaming Performance:</strong> Consider upgrading your
                    graphics card for better gaming performance. A dedicated GPU
                    will significantly improve frame rates.
                  </div>
                </div>
              )}

              {performance.workstation < 70 && (
                <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <Cpu className="h-4 w-4 text-blue-500 mt-0.5" />
                  <div>
                    <strong>Workstation Performance:</strong> For better
                    productivity performance, consider a CPU with more cores or
                    higher clock speeds.
                  </div>
                </div>
              )}

              {!build.memory?.component?.memoryType?.includes("DDR5") && (
                <div className="flex items-start gap-2 p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                  <Zap className="h-4 w-4 text-purple-500 mt-0.5" />
                  <div>
                    <strong>Memory:</strong> DDR5 memory can provide better
                    performance and future-proofing compared to DDR4.
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
);

PerformanceEstimator.displayName = "PerformanceEstimator";
