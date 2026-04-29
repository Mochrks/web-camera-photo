import { useState } from "react";
import { useSession } from "@/context/session/SessionContext";

export const DUMMY_PACKAGES = [
  {
    id: "premium",
    name: "Basic Plan",
    duration: "1 Hour",
    durationSeconds: 3600,
    price: 150000,
    description: "Perfect for quick sessions and simple memories.",
  },
  {
    id: "pro",
    name: "Pro Moment",
    duration: "2 Hours",
    durationSeconds: 7200,
    price: 230000,
    description: "Our most popular choice. More time, more fun.",
    popular: true,
  },
  {
    id: "ultra",
    name: "Ultra Capture",
    duration: "10 Hours",
    durationSeconds: 36000,
    price: 50000000,
    description: "Ultimate experience for full-day events and weddings.",
  },
];

export const usePackage = () => {
  const { startSession } = useSession();
  const [step, setStep] = useState<"SELECT_PACKAGE" | "PAYMENT">("SELECT_PACKAGE");
  const [selectedPkg, setSelectedPkg] = useState<(typeof DUMMY_PACKAGES)[0] | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSelectPackage = (pkg: (typeof DUMMY_PACKAGES)[0]) => {
    setSelectedPkg(pkg);
    setStep("PAYMENT");
  };

  const handlePayment = () => {
    if (!customerName || !selectedPkg) return;
    setIsProcessing(true);

    // Simulate payment process delay
    setTimeout(() => {
      startSession(selectedPkg.name, customerName, selectedPkg.durationSeconds);
    }, 1500);
  };

  return {
    step,
    setStep,
    selectedPkg,
    customerName,
    setCustomerName,
    isProcessing,
    formatPrice,
    handleSelectPackage,
    handlePayment,
  };
};
