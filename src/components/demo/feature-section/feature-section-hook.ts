import { Camera, Edit3, Share2, Zap, Shield, Sparkles } from "lucide-react";
import { Feature } from "@/types/components/feature-section";

export const useFeatureSection = () => {
  const features: Feature[] = [
    {
      icon: Camera,
      title: "Studio Quality Optics",
      description: "High-fidelity DSLR capture with professional studio lighting for every shot.",
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
    },
    {
      icon: Edit3,
      title: "AI Smart Retouch",
      description: "Neural network powered skin smoothing and color grading in real-time.",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      icon: Share2,
      title: "Instant Cloud Sync",
      description: "Scan QR and get your high-res originals synced to your device instantly.",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: Zap,
      title: "Ultra-Fast Printing",
      description: "Sub-10 second dye-sublimation prints that last a lifetime.",
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Private encrypted galleries with password protection for every event.",
      color: "text-sky-500",
      bg: "bg-sky-500/10",
    },
    {
      icon: Sparkles,
      title: "Custom Overlays",
      description: "Bespoke branded frames and animations tailored to your theme.",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  return { features };
};
