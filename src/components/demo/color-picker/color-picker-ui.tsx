"use client";

import React from "react";
import { ColorPickerProps } from "@/types/components/color-picker";

interface ColorPickerUIProps extends ColorPickerProps {
  hue: number;
  setHue: (hue: number) => void;
  saturation: number;
  setSaturation: (saturation: number) => void;
  lightness: number;
  setLightness: (lightness: number) => void;
}

export const ColorPickerUI = ({
  color,
  hue,
  setHue,
  saturation,
  setSaturation,
  lightness,
  setLightness,
}: ColorPickerUIProps) => {
  return (
    <div className="flex flex-col space-y-4">
      <div className="w-64 h-32 rounded-lg shadow-inner" style={{ backgroundColor: color }}></div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Colors</label>
        <input
          type="range"
          min="0"
          max="360"
          value={hue}
          onChange={(e) => setHue(Number(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, 
                            rgb(255, 0, 0), 
                            rgb(255, 255, 0), 
                            rgb(0, 255, 0), 
                            rgb(0, 255, 255), 
                            rgb(0, 0, 255), 
                            rgb(255, 0, 255), 
                            rgb(255, 0, 0))`,
          }}
        />
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Saturation</label>
        <input
          type="range"
          min="0"
          max="100"
          value={saturation}
          onChange={(e) => setSaturation(Number(e.target.value))}
          className="w-full h-2 bg-gradient-to-r from-gray-300 to-red-500 rounded-lg appearance-none cursor-pointer"
        />
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Lightness</label>
        <input
          type="range"
          min="0"
          max="100"
          value={lightness}
          onChange={(e) => setLightness(Number(e.target.value))}
          className="w-full h-2 bg-gradient-to-r from-black via-gray-500 to-white rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};
