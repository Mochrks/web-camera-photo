"use client";

import { LayoutSelector } from "./components/layout-selector";
import Camera from "@/components/camera/main";
import * as Layouts from "@/components/camera/layouts";
import { Button } from "@/components/ui/button";
import Confetti, { ConfettiRef } from "@/components/ui/confetti";
import { Download, Play, Printer, Settings2, Sparkles, RotateCcw, Timer } from "lucide-react";
import Image from "next/image";
import { AdvancedEditor } from "./components/advanced-editor";
import { GifPreview } from "./components/gif-preview";
import { RefObject, useMemo, useCallback } from "react";
import { LayoutProps } from "@/types/components/camera";

interface CaptureUIProps {
  selectedLayout: number | null;
  setSelectedLayout: (id: number | null) => void;
  requiredPhotos: number;
  showCamera: boolean;
  setShowCamera: (show: boolean) => void;
  capturedImages: string[];
  finalImage: string | null;
  originalFinalImage: string | null;
  setFinalImage: (img: string | null) => void;
  isEditing: boolean;
  setIsEditing: (edit: boolean) => void;
  confettiRef: RefObject<ConfettiRef>;
  handleLayoutSelect: (layoutId: number, count: number) => void;
  handleCapturedImages: (images: string[]) => void;
  handleLayoutSave: (dataUrl: string) => void;
  handleStartOver: () => void;
  handleRetake: () => void;
  handleRetakeSpecific: (index: number) => void;
  handleFinish: () => void;
  handleEditorSave: (filteredImageUrl: string, filterId?: number) => void;
  handlePrint: () => void;
  handleDownload: () => void;
  handleDownloadGif: () => void;
  handleLaunchStudio: () => void;
  timeLeft: number;
  isTimerActive: boolean;
  isFinished: boolean;
  isUploading: boolean;
  retakeIndex: number | null;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const CaptureUI = ({
  selectedLayout,
  setSelectedLayout,
  requiredPhotos,
  showCamera,
  setShowCamera,
  capturedImages,
  finalImage,
  originalFinalImage,
  setFinalImage,
  isEditing,
  setIsEditing,
  confettiRef,
  handleLayoutSelect,
  handleCapturedImages,
  handleLayoutSave,
  handleStartOver,
  handleRetake,
  handleRetakeSpecific,
  handleFinish,
  handleEditorSave,
  handlePrint,
  handleDownload,
  handleDownloadGif,
  handleLaunchStudio,
  timeLeft,
  isTimerActive,
  isFinished,
  isUploading,
  retakeIndex,
}: CaptureUIProps) => {
  const timerColor = useMemo(() => {
    if (timeLeft > 60) return "text-white";
    if (timeLeft > 20) return "text-yellow-400";
    return "text-red-500 animate-pulse";
  }, [timeLeft]);

  // Dynamically render the selected layout component
  const renderLayout = useCallback(() => {
    if (!selectedLayout) return null;
    const LayoutComponent = (Layouts as unknown as Record<string, React.FC<LayoutProps>>)[
      `Layout${selectedLayout}`
    ];
    if (!LayoutComponent) return null;
    return (
      <LayoutComponent images={capturedImages} onSave={handleLayoutSave} backgroundColor="#000" />
    );
  }, [selectedLayout, capturedImages, handleLayoutSave]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black overflow-hidden relative">
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />

      {/* Session Timer - Show everywhere except when camera is active */}
      {isTimerActive && !showCamera && (
        <div className="fixed bottom-8 right-8 z-[150] flex items-center gap-3 bg-black/40 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-2xl shadow-2xl">
          <Timer className={`w-5 h-5 ${timerColor}`} />
          <span className={`font-mono text-2xl font-black tracking-tighter ${timerColor}`}>
            {formatTime(timeLeft)}
          </span>
        </div>
      )}

      <div className="z-50 w-full flex flex-col items-center">
        {!selectedLayout && !showCamera && !isFinished && !finalImage && (
          <LayoutSelector onSelect={handleLayoutSelect} />
        )}

        {showCamera && (
          <div className="fixed inset-0 z-[100]">
            <Camera
              onClosed={() => {
                setShowCamera(false);
                setSelectedLayout(null);
              }}
              onCapturedImages={handleCapturedImages}
              requiredPhotos={retakeIndex !== null ? 1 : requiredPhotos}
            />
          </div>
        )}

        {capturedImages.length === requiredPhotos && !isFinished && (
          <div className="w-full max-w-6xl flex flex-col items-center gap-10 p-4 animate-in fade-in zoom-in duration-500">
            <div className="flex flex-col items-center gap-4 text-center">
              <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">
                Preview <span className="text-indigo-500">Selection</span>
              </h2>
              <p className="text-white/40 text-sm font-medium italic max-w-md">
                Click on any photo below to retake that specific shot, or click save to finish your
                layout.
              </p>
            </div>

            <div className="w-full flex flex-col lg:flex-row gap-12 items-start justify-center">
              <div className="relative group p-3 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl flex-shrink-0">
                {renderLayout()}
              </div>

              <div className="flex flex-col gap-6 w-full max-w-sm">
                <div className="grid grid-cols-2 gap-3">
                  {capturedImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleRetakeSpecific(idx)}
                      aria-label={`Retake shot ${idx + 1}`}
                      className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white/5 hover:border-indigo-500 cursor-pointer group transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 p-0 bg-transparent"
                    >
                      <Image src={img} alt={`Shot ${idx + 1}`} fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                        <RotateCcw className="w-6 h-6 text-white mb-2" />
                        <span className="text-[8px] font-black text-white uppercase tracking-widest">
                          Retake {idx + 1}
                        </span>
                      </div>
                      <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-lg text-[8px] font-black text-white border border-white/10">
                        #{idx + 1}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="space-y-4 pt-6 border-t border-white/10">
                  <Button
                    size="lg"
                    onClick={handleFinish}
                    disabled={isUploading || !finalImage}
                    className="w-full h-20 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl tracking-tight uppercase flex items-center justify-center gap-4 shadow-[0_0_50px_rgba(79,70,229,0.3)] border border-indigo-400/20 group disabled:opacity-70"
                  >
                    <span>
                      {isUploading
                        ? "GENERATING..."
                        : !finalImage
                          ? "PROCESSING LAYOUT..."
                          : "FINISH & GENERATE"}
                    </span>
                    {isUploading ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-6 h-6 group-hover:scale-125 transition-transform" />
                    )}
                  </Button>

                  <Button
                    size="lg"
                    onClick={handleRetake}
                    className="w-full h-14 rounded-2xl border-white/10 bg-white/5 text-white hover:bg-white/10 font-black text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-4"
                  >
                    <RotateCcw className="w-4 h-4 text-yellow-400" />
                    RETAKE ALL
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {finalImage && isFinished && (
          <div className="flex flex-col items-center max-w-7xl w-full px-4 pt-10 pb-24 gap-12">
            <div className="w-full flex flex-col xl:flex-row gap-8 items-stretch justify-center">
              {/* Photo Strip Section */}
              <div className="flex-1 flex flex-col gap-4 max-w-xl">
                <div className="flex items-center justify-between px-4">
                  <h3 className="text-sm font-black text-indigo-500 uppercase tracking-[0.3em]">
                    01. Photo Strip
                  </h3>
                  <div className="h-[1px] flex-1 mx-4 bg-white/10" />
                </div>
                <div className="relative group p-2 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={finalImage}
                      alt="Final Layout"
                      fill
                      unoptimized
                      className="w-full h-auto rounded-[2rem] object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* GIF Section */}
              <div className="flex-1 flex flex-col gap-4 max-w-sm">
                <div className="flex items-center justify-between px-4">
                  <h3 className="text-sm font-black text-indigo-500 uppercase tracking-[0.3em]">
                    02. GIF
                  </h3>
                  <div className="h-[1px] flex-1 mx-4 bg-white/10" />
                </div>
                <div className="flex flex-col gap-4 h-full">
                  <div className="relative flex-1 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden min-h-[400px]">
                    <GifPreview images={capturedImages} interval={400} />
                    <div className="absolute top-4 right-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDownloadGif}
                        className="bg-indigo-600/90 hover:bg-indigo-700 border-none text-white rounded-xl px-4 h-10 shadow-lg"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        GET GIF
                      </Button>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 p-6 flex flex-col gap-4">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                        Studio <span className="text-indigo-500">Result</span>
                      </h2>
                      <p className="text-[10px] text-white/40 font-medium tracking-tight">
                        Your session is complete. Download your memories below.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      <Button
                        size="lg"
                        onClick={handleDownload}
                        className="h-14 rounded-xl bg-white text-black hover:bg-neutral-200 font-black text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-3 shadow-xl"
                      >
                        <Download className="w-4 h-4" />
                        Download Strip
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          size="lg"
                          onClick={() => setIsEditing(true)}
                          className="h-14 rounded-xl bg-neutral-900 border border-white/10 text-white hover:bg-neutral-800 font-black text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-xl"
                        >
                          <Settings2 className="w-4 h-4 text-indigo-500" />
                          Edit
                        </Button>
                        <Button
                          size="lg"
                          onClick={handlePrint}
                          className="h-14 rounded-xl bg-neutral-900 border border-white/10 text-white hover:bg-neutral-800 font-black text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-xl"
                        >
                          <Printer className="w-4 h-4 text-emerald-500" />
                          Print
                        </Button>
                      </div>

                      <Button
                        size="lg"
                        onClick={handleStartOver}
                        className="h-14 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 font-black text-[10px] tracking-[0.2em] uppercase flex items-center justify-center gap-2"
                      >
                        <Play className="w-3 h-3" />
                        NEW SESSION
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Confetti
              ref={confettiRef}
              manualstart={true}
              className="absolute left-0 top-0 z-0 size-full pointer-events-none"
              onMouseEnter={() => confettiRef.current?.fire({})}
            />
          </div>
        )}

        {isEditing && originalFinalImage && (
          <AdvancedEditor
            image={originalFinalImage}
            onSave={handleEditorSave}
            onCancel={() => setIsEditing(false)}
          />
        )}
      </div>
    </div>
  );
};
