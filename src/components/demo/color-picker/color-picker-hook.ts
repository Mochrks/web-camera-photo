import { useState, useEffect } from "react";
import { ColorPickerProps } from "@/types/components/color-picker";

export const useColorPicker = ({ color, onChange }: ColorPickerProps) => {
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(50);
  const [lightness, setLightness] = useState(50);

  useEffect(() => {
    const hslToHex = (h: number, s: number, l: number) => {
      l /= 100;
      const a = (s * Math.min(l, 1 - l)) / 100;
      const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color)
          .toString(16)
          .padStart(2, "0");
      };
      return `#${f(0)}${f(8)}${f(4)}`;
    };

    const newColor = hslToHex(hue, saturation, lightness);
    onChange(newColor);
  }, [hue, saturation, lightness, onChange]);

  return {
    hue,
    setHue,
    saturation,
    setSaturation,
    lightness,
    setLightness,
  };
};
