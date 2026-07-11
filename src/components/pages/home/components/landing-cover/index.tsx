"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Camera, ArrowRight, Star } from "lucide-react";
import { LandingCoverProps } from "@/types/components/home";
import { useLanding } from "./landing-hook";

const ScrollingColumn = ({
  images,
  duration,
  reverse = false,
}: {
  images: string[];
  duration: number;
  reverse?: boolean;
}) => {
  return (
    <motion.div
      initial={{ y: reverse ? "-50%" : "0%" }}
      animate={{ y: reverse ? "0%" : "-50%" }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
      className="flex flex-col gap-4 py-4"
    >
      {[...images, ...images].map((src, i) => (
        <div
          key={`bg-img-${i}`}
          className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden grayscale-[0.2] hover:grayscale-0 transition-all duration-700 opacity-70 bg-neutral-900"
        >
          <Image src={src} alt="Gallery item" fill className="object-cover" unoptimized />
        </div>
      ))}
    </motion.div>
  );
};

export function LandingCover({ onStart }: Readonly<LandingCoverProps>) {
  const { images, isLoading } = useLanding();

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden selection:bg-indigo-500/30">
      {/* Animated Background */}
      {isLoading ? (
        <div className="absolute inset-0 z-0 opacity-80 overflow-hidden pointer-events-none">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 h-full scale-125 -rotate-6 translate-y-[-5%] p-4">
            {Array.from({ length: 6 }).map((_, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-4 py-4">
                {Array.from({ length: 4 }).map((_, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="w-full aspect-[3/4] rounded-2xl bg-white/20 animate-pulse border border-white/10"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 z-0 opacity-80 pointer-events-none overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 h-full scale-125 -rotate-6 translate-y-[-5%]">
            <ScrollingColumn images={images.slice(0, Math.ceil(images.length / 6))} duration={30} />
            <ScrollingColumn
              images={images.slice(Math.ceil(images.length / 6), Math.ceil(images.length / 6) * 2)}
              duration={35}
              reverse
            />
            <ScrollingColumn
              images={images.slice(
                Math.ceil(images.length / 6) * 2,
                Math.ceil(images.length / 6) * 3
              )}
              duration={32}
            />
            <ScrollingColumn
              images={images.slice(
                Math.ceil(images.length / 6) * 3,
                Math.ceil(images.length / 6) * 4
              )}
              duration={38}
              reverse
            />
            <ScrollingColumn
              images={images.slice(
                Math.ceil(images.length / 6) * 4,
                Math.ceil(images.length / 6) * 5
              )}
              duration={34}
            />
            <ScrollingColumn
              images={images.slice(Math.ceil(images.length / 6) * 5)}
              duration={31}
              reverse
            />
          </div>
        </div>
      )}

      {/* Dark Overlays for depth */}
      <div className="absolute inset-0 z-10 bg-black/60 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-black/20 pointer-events-none" />

      <div className="relative z-50 h-full w-full max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-[10px] font-black tracking-[0.2em] uppercase shadow-2xl backdrop-blur-md">
            <Star className="w-3 h-3 fill-indigo-400" />
            <span>Premium Photobooth Experience</span>
            <Star className="w-3 h-3 fill-indigo-400" />
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 relative"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.95] italic uppercase drop-shadow-xl">
            REDEFINE <br />
            MOMENTS
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <p className="text-neutral-300 text-lg md:text-xl font-medium leading-relaxed tracking-tight drop-shadow-md">
            Transform your events into art. High-fidelity prints meets
            <span className="text-white font-black"> cinematic digital experiences.</span>
          </p>
        </motion.div>

        {/* CTA Grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Button
            size="lg"
            onClick={onStart}
            disabled={isLoading}
            className="group relative h-20 px-12 text-xl font-black bg-white text-black hover:bg-indigo-500 hover:text-white transition-all duration-500 rounded-full flex items-center gap-4 border-none active:scale-95 disabled:opacity-50"
          >
            <Camera className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            {isLoading ? "LOADING..." : "LAUNCH STUDIO"}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 pt-12 border-t border-white/10 w-full flex flex-wrap justify-center gap-12 md:gap-24"
        >
          {[
            { label: "Active Studios", value: "240+" },
            { label: "Captured Moments", value: "1.2M" },
            { label: "Partner Brands", value: "45" },
          ].map((stat, i: number) => (
            <div key={stat.label + i} className="text-center group cursor-default">
              <p className="text-2xl md:text-4xl font-black text-white group-hover:text-indigo-400 transition-colors duration-300">
                {stat.value}
              </p>
              <p className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-black mt-1 group-hover:text-neutral-400">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
