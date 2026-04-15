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
  id: number;
  nameFilter: string;
  images: string;
}

export interface ChooseFilterProps {}
