import {
  Droplets,
  Gem,
  Globe,
  Hand,
  Layers,
  Moon,
  Shield,
  Sun,
  Timer,
  Watch,
  Wind,
  Zap,
} from "lucide-react";

type FeatureMeta = { icon: React.ElementType; color: string; bg: string };

const featureMap: Record<string, FeatureMeta> = {
  // water
  "200m Water Resistant": { icon: Droplets, color: "#0ea5e9", bg: "#e0f2fe" },
  "100m Water Resistant": { icon: Droplets, color: "#0ea5e9", bg: "#e0f2fe" },
  "50m Water Resistant":  { icon: Droplets, color: "#0ea5e9", bg: "#e0f2fe" },
  "10ATM Water Resistant":{ icon: Droplets, color: "#0ea5e9", bg: "#e0f2fe" },
  "5ATM Water Resistant": { icon: Droplets, color: "#0ea5e9", bg: "#e0f2fe" },
  // crystal
  "Sapphire Crystal":     { icon: Gem,      color: "#8b5cf6", bg: "#ede9fe" },
  // movement
  "Chronograph":          { icon: Timer,    color: "#f59e0b", bg: "#fef3c7" },
  "Tourbillon Movement":  { icon: Timer,    color: "#f59e0b", bg: "#fef3c7" },
  "Hand-wound":           { icon: Hand,     color: "#f59e0b", bg: "#fef3c7" },
  "Solar Powered":        { icon: Sun,      color: "#f97316", bg: "#ffedd5" },
  // case
  "Titanium Case":        { icon: Shield,   color: "#64748b", bg: "#f1f5f9" },
  "Stainless Steel":      { icon: Shield,   color: "#64748b", bg: "#f1f5f9" },
  "Matte Black Case":     { icon: Moon,     color: "#1e293b", bg: "#f1f5f9" },
  // strap
  "Leather Strap":        { icon: Layers,   color: "#92400e", bg: "#fef3c7" },
  "Canvas Strap":         { icon: Layers,   color: "#92400e", bg: "#fef3c7" },
  // features
  "GMT Function":         { icon: Globe,    color: "#10b981", bg: "#d1fae5" },
  "GMT Dual Timezone":    { icon: Globe,    color: "#10b981", bg: "#d1fae5" },
  "Luminous Markers":     { icon: Zap,      color: "#6366f1", bg: "#e0e7ff" },
  "Lume Dial":            { icon: Zap,      color: "#6366f1", bg: "#e0e7ff" },
  "Skeleton Dial":        { icon: Watch,    color: "#ec4899", bg: "#fce7f3" },
  "Slim Profile":         { icon: Wind,     color: "#06b6d4", bg: "#cffafe" },
  "Shockproof":           { icon: Shield,   color: "#22c55e", bg: "#dcfce7" },
  "Screw-down Crown":     { icon: Shield,   color: "#64748b", bg: "#f1f5f9" },
  "Tachymeter Bezel":     { icon: Timer,    color: "#f59e0b", bg: "#fef3c7" },
  "Ceramic Bezel":        { icon: Gem,      color: "#8b5cf6", bg: "#ede9fe" },
  "Rotating Bezel":       { icon: Timer,    color: "#f59e0b", bg: "#fef3c7" },
  "Slide Rule Bezel":     { icon: Timer,    color: "#f59e0b", bg: "#fef3c7" },
  "41mm Case":            { icon: Watch,    color: "#64748b", bg: "#f1f5f9" },
  "42mm Case":            { icon: Watch,    color: "#64748b", bg: "#f1f5f9" },
  "Hand-finished":        { icon: Hand,     color: "#92400e", bg: "#fef3c7" },
};

const fallback: FeatureMeta = { icon: Shield, color: "#64748b", bg: "#f1f5f9" };

export function FeatureChip({ label }: { label: string }) {
  const meta = featureMap[label] ?? fallback;
  const Icon = meta.icon;
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
      <Icon className="h-3 w-3 flex-shrink-0" />
      {label}
    </span>
  );
}
