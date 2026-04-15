"use client";

import { ArrowLeftRight, Images, X, Timer, Zap, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CameraView } from "../camera-view/index";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { CameraProps } from "@/types/components/camera";

interface CameraUIProps extends CameraProps {
  camera: any;
  sessionImages: string[];
  photoCount: number;
  timerActive: boolean;
  setTimerActive: (active: boolean) => void;
  timerDuration: number;
  setTimerDuration: (duration: number) => void;
  showFlash: boolean;
  showGrid: boolean;
  setShowGrid: (show: boolean) => void;
  timerCount: number;
  flashMode: string;
  setFlashMode: (mode: any) => void;
  lastPhoto: string | null;
  switchCamera: () => void;
  handleCapture: () => void;
  handleClose: () => void;
}

export const CameraUI = ({
  requiredPhotos,
  camera,
  sessionImages,
  photoCount,
  timerActive,
  setTimerActive,
  timerDuration,
  setTimerDuration,
  showFlash,
  showGrid,
  setShowGrid,
  timerCount,
  flashMode,
  setFlashMode,
  lastPhoto,
  switchCamera,
  handleCapture,
  handleClose,
}: CameraUIProps) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-black text-white font-sans overflow-hidden select-none">
      {/* Background Camera View */}
      <div className="absolute inset-0 z-0">
        <CameraView ref={camera} />

        <AnimatePresence>
          {showFlash && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-white z-[120] pointer-events-none"
            />
          )}

          {lastPhoto && (
            <motion.div
              initial={{ scale: 1.2, opacity: 1, rotate: 0 }}
              animate={{
                scale: 0.1,
                x: -300,
                y: 400,
                opacity: 0,
                rotate: -20,
              }}
              transition={{ duration: 0.8, ease: "circIn" }}
              className="absolute inset-0 z-[115] flex items-center justify-center pointer-events-none"
            >
              <div className="relative w-[300px] aspect-[3/4] border-[12px] border-white shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-lg overflow-hidden">
                <Image
                  src={lastPhoto}
                  alt="Last Photo Capture"
                  fill
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showGrid && (
          <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
            <div className="absolute top-0 bottom-0 left-1/3 w-px bg-white" />
            <div className="absolute top-0 bottom-0 left-2/3 w-px bg-white" />
            <div className="absolute left-0 right-0 top-1/3 h-px bg-white" />
            <div className="absolute left-0 right-0 top-2/3 h-px bg-white" />
          </div>
        )}
      </div>

      {/* Top Bar */}
      <div className="relative h-20 flex items-center justify-between px-6 z-50 bg-black/40">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-white/10 hover:bg-white/20 text-white"
          onClick={handleClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-4">
          <button
            onClick={() =>
              setFlashMode((curr: string) =>
                curr === "auto" ? "on" : curr === "on" ? "off" : "auto"
              )
            }
            className={cn(
              "w-10 h-10 flex items-center justify-center rounded-full transition-all",
              flashMode !== "off" ? "text-yellow-400 bg-yellow-400/20" : "text-white bg-white/10"
            )}
          >
            <Zap className={cn("h-4 w-4", flashMode === "on" && "fill-current")} />
          </button>

          <div className="flex items-center gap-2">
            {!timerActive ? (
              <button
                onClick={() => {
                  setTimerActive(true);
                  setTimerDuration(3);
                }}
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all text-white bg-white/10"
              >
                <Timer className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex items-center bg-yellow-400/20 rounded-full p-1 border border-yellow-400/20">
                {[3, 5, 10].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimerDuration(t)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-[10px] font-black transition-all",
                      timerDuration === t
                        ? "bg-yellow-400 text-black"
                        : "text-yellow-400/60 hover:text-yellow-400"
                    )}
                  >
                    {t}s
                  </button>
                ))}
                <button
                  onClick={() => setTimerActive(false)}
                  className="px-3 py-1.5 rounded-full text-[10px] font-black text-white/40 hover:text-white"
                >
                  OFF
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowGrid(!showGrid)}
            className={cn(
              "w-10 h-10 flex items-center justify-center rounded-full transition-all",
              showGrid ? "text-yellow-400 bg-yellow-400/20" : "text-white bg-white/10"
            )}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col items-end">
          <div className="px-4 py-1 rounded-full bg-indigo-600 text-[10px] font-black tracking-widest border border-indigo-400">
            {photoCount} / {requiredPhotos}
          </div>
        </div>
      </div>

      {/* Countdown */}
      <div className="flex-1 flex items-center justify-center pointer-events-none relative z-50">
        <AnimatePresence>
          {timerCount > 0 && (
            <motion.span
              key={timerCount}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-[6rem] sm:text-[12rem] font-black text-white"
            >
              {timerCount}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Bar */}
      <div className="relative h-48 sm:h-64 flex flex-col items-center justify-center px-6 sm:px-10 z-50 bg-black/60 pb-8 sm:pb-10">
        <div className="w-full max-w-lg flex items-center justify-between gap-8">
          <div className="w-16 h-16 rounded-full border border-white/20 bg-neutral-900 overflow-hidden">
            {sessionImages.length > 0 ? (
              <Image
                src={sessionImages[sessionImages.length - 1]}
                alt="Captured Preview"
                width={64}
                height={64}
                unoptimized
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center opacity-20">
                <Images className="w-4 h-4" />
              </div>
            )}
          </div>

          <button
            onClick={handleCapture}
            disabled={photoCount === requiredPhotos || timerCount > 0}
            className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center group"
          >
            <div className="absolute inset-0 rounded-full border-[4px] border-white transition-all group-active:scale-90" />
            <div
              className={cn(
                "w-[80%] h-[80%] rounded-full bg-white transition-all",
                photoCount === requiredPhotos || timerCount > 0 ? "opacity-20" : "opacity-100"
              )}
            />
          </button>

          <button
            className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center active:rotate-180"
            onClick={switchCamera}
          >
            <ArrowLeftRight className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 flex z-[100]">
        {[...Array(requiredPhotos)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "grow h-full transition-all duration-300",
              i < photoCount ? "bg-indigo-500" : "bg-white/10"
            )}
          />
        ))}
      </div>
    </div>
  );
};
