"use client";

import { ChevronUp, PaintBucket } from "lucide-react";
import ColorPicker from "../color-picker";
import { Button } from "@/components/ui/button";

interface ColorPickerCTAUIProps {
  isOpen: boolean;
  tempColor: string;
  handleColorChange: (color: string) => void;
  applyColorChange: () => void;
  toggleOpen: () => void;
}

export const ColorPickerCTAUI = ({
  isOpen,
  tempColor,
  handleColorChange,
  applyColorChange,
  toggleOpen,
}: ColorPickerCTAUIProps) => {
  return (
    <div className="fixed bottom-4 right-4">
      {isOpen && (
        <div className="mb-4 py-10 bg-white rounded-lg shadow-lg border-2 p-5 text-black">
          <ColorPicker color={tempColor} onChange={handleColorChange} />
          <Button
            onClick={applyColorChange}
            variant="outline"
            className="w-full mt-2 px-4 py-2 border-black"
          >
            Apply
          </Button>
        </div>
      )}
      <button
        type="button"
        onClick={toggleOpen}
        className="flex items-center justify-center w-full h-full p-5 rounded-xl text-white shadow-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 border-none cursor-pointer"
      >
        <PaintBucket className="w-6 h-6 mr-5" />
        <ChevronUp
          className={`w-6 h-6 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
};
