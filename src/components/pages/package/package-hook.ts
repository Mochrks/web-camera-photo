import { useState, useEffect } from "react";
import { useSession } from "@/context/session/SessionContext";
import { sessionService } from "@/services/session.service";
import { PackageItem } from "@/types/services/session";
import { toast } from "sonner";

export const usePackage = () => {
  const { startSession } = useSession();
  const [step, setStep] = useState<"SELECT_PACKAGE" | "PAYMENT">("SELECT_PACKAGE");
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [selectedPkg, setSelectedPkg] = useState<PackageItem | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [voucherCode, setVoucherCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isVoucherApplied, setIsVoucherApplied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setIsLoading(true);
        const response = await sessionService.session_photo.packages();
        if (response.success) {
          setPackages(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch packages:", error);
        toast.error("Failed to load packages. Please check your connection.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSelectPackage = (pkg: PackageItem) => {
    setSelectedPkg(pkg);
    setStep("PAYMENT");
  };

  const handleApplyVoucher = () => {
    if (!voucherCode) return;

    // Dummy Voucher Logic
    if (voucherCode.toUpperCase() === "PHOTO10") {
      setDiscountAmount(10000);
      setIsVoucherApplied(true);
      toast.success("Voucher Applied! Discount Rp 10.000");
    } else if (voucherCode.toUpperCase() === "PROMO50") {
      const discount = selectedPkg ? selectedPkg.price * 0.5 : 0;
      setDiscountAmount(discount);
      setIsVoucherApplied(true);
      toast.success("Voucher Applied! 50% Discount");
    } else {
      setDiscountAmount(0);
      setIsVoucherApplied(false);
      toast.error("Invalid voucher code");
    }
  };

  const handlePayment = async () => {
    if (!customerName || !selectedPkg) return;
    setIsProcessing(true);

    try {
      // In a real app, you'd send voucherCode to the API
      const response = await sessionService.session_photo.create({
        package_id: selectedPkg.id,
        customer_name: customerName,
      });

      if (response.success) {
        // Convert duration_minutes to seconds for the session context
        const durationSeconds = selectedPkg.duration_minutes * 60;
        startSession(
          String(response.data.session.id),
          selectedPkg.name,
          customerName,
          durationSeconds
        );
      } else {
        toast.error("Failed to create session. Please try again.");
      }
    } catch (error) {
      console.error("Payment integration failed:", error);
      toast.error("Connection error. The service might be down.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDuration = (minutes: number) => {
    if (minutes >= 60) {
      const hours = minutes / 60;
      return `${hours} ${hours > 1 ? "Hours" : "Hour"}`;
    }
    return `${minutes} Minutes`;
  };

  return {
    step,
    setStep,
    packages,
    selectedPkg,
    customerName,
    setCustomerName,
    voucherCode,
    setVoucherCode,
    discountAmount,
    isVoucherApplied,
    handleApplyVoucher,
    isProcessing,
    isLoading,
    formatPrice,
    formatDuration,
    handleSelectPackage,
    handlePayment,
  };
};
