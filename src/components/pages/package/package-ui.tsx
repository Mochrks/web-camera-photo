"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Package, CreditCard, User, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { PackageItem } from "@/types/services/session";
import { cn } from "@/lib/utils";

interface PackageUIProps {
  step: "SELECT_PACKAGE" | "PAYMENT";
  setStep: (step: "SELECT_PACKAGE" | "PAYMENT") => void;
  packages: PackageItem[];
  selectedPkg: PackageItem | null;
  customerName: string;
  setCustomerName: (name: string) => void;
  isProcessing: boolean;
  isLoading: boolean;
  formatPrice: (price: number) => string;
  formatDuration: (minutes: number) => string;
  handleSelectPackage: (pkg: PackageItem) => void;
  handlePayment: () => void;
  voucherCode: string;
  setVoucherCode: (code: string) => void;
  discountAmount: number;
  isVoucherApplied: boolean;
  handleApplyVoucher: () => void;
}

export const PackageUI = ({
  step,
  setStep,
  packages,
  selectedPkg,
  customerName,
  setCustomerName,
  isProcessing,
  isLoading,
  formatPrice,
  formatDuration,
  handleSelectPackage,
  handlePayment,
  voucherCode,
  setVoucherCode,
  discountAmount,
  isVoucherApplied,
  handleApplyVoucher,
}: PackageUIProps) => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30 overflow-hidden relative flex flex-col items-center justify-center p-6">
      {/* Background grain */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="absolute inset-0 bg-dots opacity-20 z-0 pointer-events-none" />

      {/* Header */}
      <div className="absolute top-8 left-8 z-50">
        <Button
          asChild
          variant="ghost"
          className="text-white hover:bg-white/10 hover:text-white rounded-full"
        >
          <Link href="/">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </Link>
        </Button>
      </div>

      <AnimatePresence mode="wait">
        {step === "SELECT_PACKAGE" && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-6xl z-10 flex flex-col items-center"
          >
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">
                CHOOSE <span className="text-indigo-500">EXPERIENCE</span>
              </h1>
              <p className="text-white/50 text-lg max-w-lg mx-auto">
                Select a package that perfectly fits your event duration and needs.
              </p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-full h-[440px] rounded-3xl p-8 bg-neutral-100/50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 flex flex-col animate-pulse"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <Skeleton className="w-10 h-10 rounded-2xl bg-neutral-200 dark:bg-white/20" />
                      <Skeleton className="h-4 w-24 bg-neutral-200 dark:bg-white/20" />
                    </div>
                    <div className="space-y-4 flex-1">
                      <Skeleton className="h-10 w-3/4 bg-neutral-200 dark:bg-white/20" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-full bg-neutral-200 dark:bg-white/20" />
                        <Skeleton className="h-4 w-2/3 bg-neutral-200 dark:bg-white/20" />
                      </div>
                      <Skeleton className="h-12 w-1/2 bg-neutral-200 dark:bg-white/20 mt-6" />
                    </div>
                    <div className="pt-6 border-t border-neutral-200 dark:border-white/10 flex justify-between items-center">
                      <Skeleton className="h-4 w-16 bg-neutral-200 dark:bg-white/20" />
                      <Skeleton className="h-4 w-20 bg-neutral-200 dark:bg-white/20" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                {packages.map((pkg) => {
                  const isPopular = pkg.id === 2; // "Pro Moment" is typically ID 2 in the user's example
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => handleSelectPackage(pkg)}
                      className={`text-left relative cursor-pointer group rounded-3xl p-8 border backdrop-blur-md transition-all duration-300 w-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        isPopular
                          ? "bg-indigo-600/10 border-indigo-500"
                          : "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10"
                      }`}
                    >
                      {isPopular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                          Most Popular
                        </div>
                      )}
                      <div className="flex items-center gap-3 mb-6">
                        <Package
                          className={`w-10 h-10 ${isPopular ? "text-indigo-400" : "text-white/70"}`}
                        />
                        <h4 className="text-white uppercase font-black tracking-[0.2em] text-[15px]">
                          {pkg.code}
                        </h4>
                      </div>
                      <h3 className="text-2xl font-black mb-2">{pkg.name}</h3>
                      <p className="text-sm text-white/50 mb-8 h-10 line-clamp-2">
                        {pkg.description || "Experience the best of photobooth magic."}
                      </p>

                      <div className="flex items-end gap-2 mb-8">
                        <span className="text-3xl font-black">{formatPrice(pkg.price)}</span>
                      </div>

                      <div className="inline-flex w-full items-center justify-between text-sm font-bold uppercase tracking-widest border-t border-white/10 pt-6">
                        <span className="text-white/60">Duration</span>
                        <span className={isPopular ? "text-indigo-400" : "text-white"}>
                          {formatDuration(pkg.duration_minutes)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {step === "PAYMENT" && selectedPkg && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="w-full max-w-md z-10"
          >
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl">
              <button
                onClick={() => setStep("SELECT_PACKAGE")}
                className="text-white/50 hover:text-white flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-8 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Change Package
              </button>

              <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-2">
                Checkout
              </h2>
              <p className="text-white/50 text-sm mb-8">
                Complete your details to start the photobooth session.
              </p>

              <div className="bg-black/50 rounded-2xl p-6 mb-8 border border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/60 font-medium">Selected Package</span>
                  <span className="font-bold text-indigo-400">{selectedPkg?.name || "-"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/60 font-medium">Duration</span>
                  <span className="font-bold">
                    {formatDuration(selectedPkg?.duration_minutes ?? 0)}
                  </span>
                </div>
                {isVoucherApplied && (
                  <div className="flex justify-between items-center text-emerald-400">
                    <span className="font-medium">Discount</span>
                    <span className="font-bold">-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="h-px w-full bg-white/10" />
                <div className="flex justify-between items-center">
                  <span className="text-white/60 font-medium">Total Amount</span>
                  <span className="text-2xl font-black text-emerald-400">
                    {formatPrice((selectedPkg?.price ?? 0) - discountAmount)}
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="voucher-input"
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 ml-1"
                  >
                    Voucher Code (Optional)
                  </label>
                  <div className="flex gap-2">
                    <Input
                      id="voucher-input"
                      value={voucherCode}
                      onChange={(e) => setVoucherCode(e.target.value)}
                      placeholder="Enter code"
                      className="h-14 bg-white/5 border-white/10 text-white rounded-xl focus-visible:ring-indigo-500/50 uppercase"
                    />
                    <Button
                      onClick={handleApplyVoucher}
                      disabled={!voucherCode || isVoucherApplied}
                      className={cn(
                        "h-14 px-6 rounded-xl font-bold uppercase transition-all",
                        isVoucherApplied
                          ? "bg-emerald-500/20 text-emerald-500"
                          : "bg-white text-black"
                      )}
                    >
                      {isVoucherApplied ? "Applied" : "Apply"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="customer-name-input"
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 ml-1"
                  >
                    Customer Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <Input
                      id="customer-name-input"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      className="h-14 pl-12 bg-white/5 border-white/10 text-white rounded-xl focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500 placeholder:text-white/20"
                    />
                  </div>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={!customerName || isProcessing}
                  className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg uppercase tracking-wider rounded-xl transition-all active:scale-95 group"
                >
                  {isProcessing ? (
                    <span className="animate-pulse">Processing...</span>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 mr-3" />
                      PAY & START
                      <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
