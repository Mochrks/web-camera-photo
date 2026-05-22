"use client";

import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, X, Check } from "lucide-react";
import NextImage from "next/image";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  TabType,
  AdjustmentCategory,
  AdvancedEditorProps,
  FilterPreset,
} from "@/types/components/advanced-editor";
import { PRESETS, ADJUSTMENTS } from "./advanced-editor-constants";
import { RefObject } from "react";

interface AdvancedEditorUIProps extends AdvancedEditorProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  activeCategory: AdjustmentCategory;
  setActiveCategory: (cat: AdjustmentCategory) => void;
  activeAdjustment: string;
  setActiveAdjustment: (id: string) => void;
  selectedPreset: string;
  setSelectedPreset: (id: string) => void;
  values: Record<string, number>;
  setValues: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  canvasRef: RefObject<HTMLCanvasElement>;
  isProcessing: boolean;
  getFilterString: () => string;
  handleSave: () => void;
  presets: FilterPreset[];
}

export const AdvancedEditorUI = ({
  image,
  onCancel,
  activeTab,
  setActiveTab,
  activeCategory,
  setActiveCategory,
  activeAdjustment,
  setActiveAdjustment,
  selectedPreset,
  setSelectedPreset,
  values,
  setValues,
  canvasRef,
  isProcessing,
  getFilterString,
  handleSave,
  presets,
}: AdvancedEditorUIProps) => {
  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col font-sans select-none overflow-hidden">
      {/* Minimal Header */}
      <div className="h-16 flex items-center justify-between px-6 bg-black/80 backdrop-blur-md z-50">
        <button
          onClick={onCancel}
          className="p-2 -ml-2 text-white/50 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
          <button
            onClick={() => setActiveTab("filter")}
            className={cn(
              "px-6 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase transition-all",
              activeTab === "filter" ? "bg-white text-black" : "text-white/40 hover:text-white"
            )}
          >
            Filter
          </button>
          <button
            onClick={() => setActiveTab("adjust")}
            className={cn(
              "px-6 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase transition-all",
              activeTab === "adjust" ? "bg-white text-black" : "text-white/40 hover:text-white"
            )}
          >
            Adjust
          </button>
        </div>

        <button
          onClick={handleSave}
          disabled={isProcessing}
          className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-full text-[10px] font-black tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)]"
        >
          {isProcessing ? "Wait..." : "Save"}
          <Check className="w-3 h-3" />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-64px)]">
        {/* Preview Container */}
        <div className="flex-1 relative bg-neutral-950 flex items-center justify-center p-4 min-h-0">
          <div className="relative group max-w-full max-h-full">
            <div className="relative w-full h-[45vh] md:h-[75vh] min-w-[300px]">
              <NextImage
                src={image}
                alt="Preview"
                fill
                unoptimized
                style={{ filter: getFilterString() }}
                className="object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all"
              />
            </div>
            {values.vignette > 0 && (
              <div
                className="absolute inset-0 pointer-events-none rounded-lg"
                style={{
                  boxShadow: `inset 0 0 ${values.vignette * 2.5}px rgba(0,0,0,${values.vignette / 100})`,
                }}
              />
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="w-full md:w-96 bg-black border-t md:border-t-0 md:border-l border-white/10 flex flex-col p-4 md:p-6 overflow-y-auto no-scrollbar pb-12 sm:pb-6">
          <AnimatePresence mode="wait">
            {activeTab === "adjust" ? (
              <motion.div
                key="adjust"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-8">
                  <div className="flex md:grid md:grid-cols-4 md:overflow-visible flex-row overflow-x-auto no-scrollbar gap-2 md:gap-4 pb-2 -mx-2 px-2 md:mx-0 md:px-0">
                    {(["light", "color", "detail", "effects"] as AdjustmentCategory[]).map(
                      (cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setActiveCategory(cat);
                            setActiveAdjustment(ADJUSTMENTS[cat][0].id);
                          }}
                          className={cn(
                            "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all whitespace-nowrap",
                            activeCategory === cat
                              ? "bg-indigo-600 border-indigo-500 text-white"
                              : "bg-white/5 border-white/10 text-white/40"
                          )}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>

                  <div className="flex md:grid md:grid-cols-4 md:overflow-visible flex-row overflow-x-auto no-scrollbar gap-4 pb-2 -mx-2 px-2 md:mx-0 md:px-0">
                    {ADJUSTMENTS[activeCategory].map((adj) => (
                      <button
                        key={adj.id}
                        onClick={() => setActiveAdjustment(adj.id)}
                        className={cn(
                          "flex flex-col items-center gap-2 group transition-all shrink-0 md:shrink",
                          activeAdjustment === adj.id ? "scale-105" : "opacity-40"
                        )}
                      >
                        <div
                          className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center border transition-all",
                            activeAdjustment === adj.id
                              ? "bg-indigo-600 border-indigo-400 rotate-3 shadow-lg"
                              : "bg-white/5 border-white/10 group-hover:bg-white/10"
                          )}
                        >
                          <adj.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-tighter text-white/60">
                          {adj.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Slider Control */}
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[10px] font-black text-white/50 tracking-[0.2em] uppercase">
                        {
                          Object.values(ADJUSTMENTS)
                            .flat()
                            .find((a) => a.id === activeAdjustment)?.label
                        }
                      </span>
                      <span className="text-xl font-black text-indigo-400">
                        {values[activeAdjustment] > 0
                          ? `+${values[activeAdjustment]}`
                          : values[activeAdjustment]}
                      </span>
                    </div>
                    <Slider
                      value={[values[activeAdjustment]]}
                      min={
                        Object.values(ADJUSTMENTS)
                          .flat()
                          .find((a) => a.id === activeAdjustment)?.min
                      }
                      max={
                        Object.values(ADJUSTMENTS)
                          .flat()
                          .find((a) => a.id === activeAdjustment)?.max
                      }
                      step={1}
                      onValueChange={(v) =>
                        setValues((prev) => ({ ...prev, [activeAdjustment]: v[0] }))
                      }
                      className="w-full"
                    />
                    <div className="flex justify-center mt-6">
                      <button
                        onClick={() => {
                          const adj = Object.values(ADJUSTMENTS)
                            .flat()
                            .find((a) => a.id === activeAdjustment);
                          if (adj)
                            setValues((prev) => ({
                              ...prev,
                              [activeAdjustment]: adj.defaultValue,
                            }));
                        }}
                        className="flex items-center gap-2 text-[9px] font-bold text-white/20 hover:text-white/60 uppercase tracking-widest transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="filter"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex md:grid md:grid-cols-2 md:overflow-visible flex-row overflow-x-auto no-scrollbar gap-4 pb-4 -mx-2 px-2 md:mx-0 md:px-0">
                  {presets.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setSelectedPreset(preset.id)}
                      className={cn(
                        "relative w-28 md:w-auto aspect-[3/4] shrink-0 md:shrink-0 rounded-2xl overflow-hidden border-2 transition-all p-1",
                        selectedPreset === preset.id
                          ? "border-indigo-600 bg-indigo-600/20"
                          : "border-white/5 bg-white/5"
                      )}
                    >
                      <div className="w-full h-full rounded-xl overflow-hidden relative">
                        <NextImage
                          src={image}
                          alt={preset.name}
                          fill
                          unoptimized
                          style={{ filter: preset.filter }}
                          className="object-cover bg-black"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2 right-2 text-[8px] font-black text-white uppercase tracking-wider text-center leading-tight">
                          {preset.name}
                        </span>
                        {selectedPreset === preset.id && (
                          <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-indigo-600 stroke-[4px]" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
