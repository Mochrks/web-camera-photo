export interface FilterData {
  id: number;
  name: string;
  adjustments: {
    brightness: number;
    contrast: number;
    saturation: number;
    whites: number;
    blacks: number;
    sharpness: number;
    hue: number;
  };
}

export interface Artwork {
  nameFilter: string;
  images: string;
}
