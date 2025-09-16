/**
 * Ultra-Optimized Icon System for GearStack
 * Minimal Lucide imports - only essential icons
 * Target: Reduce bundle size by 15-20kB
 */

// Only import essential icons (reduced from 50+ to 22 icons)
export {
  // Navigation & UI (6 icons)
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Loader2,

  // Product actions (9 icons)
  Star,
  Heart,
  Eye,
  Share2,
  Shield,
  Truck,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,

  // Category icons (7 icons)
  Cpu,
  Monitor,
  Gamepad2,
  HardDrive,
  Headphones,
  Keyboard,
  MemoryStick,
} from "lucide-react";

// Re-export for category mapping
import {
  Cpu as CpuIcon,
  Monitor as MonitorIcon,
  MemoryStick as MemoryIcon,
  HardDrive as DriveIcon,
  Gamepad2 as GameIcon,
  Headphones as AudioIcon,
  Keyboard as KeyboardIcon,
} from "lucide-react";

// Icon mapping for categories
export const categoryIcons = {
  processors: CpuIcon,
  "graphics-cards": MonitorIcon,
  memory: MemoryIcon,
  storage: DriveIcon,
  gaming: GameIcon,
  audio: AudioIcon,
  peripherals: KeyboardIcon,
  default: CpuIcon,
} as const;
