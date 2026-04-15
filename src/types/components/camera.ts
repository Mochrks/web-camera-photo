export interface ErrorMessages {
  noCameraAccessible: string;
  permissionDenied: string;
  switchCamera: string;
  canvas: string;
}

export const defaultErrorMessages: ErrorMessages = {
  noCameraAccessible:
    "No camera device accessible. Please connect your camera or try a different browser.",
  permissionDenied: "Permission denied. Please refresh and give camera permission.",
  switchCamera:
    "It is not possible to switch camera to different one because there is only one video device accessible.",
  canvas: "Canvas is not supported.",
};

export interface CameraViewProps {
  errorMessages?: ErrorMessages;
  videoReadyCallback?: () => void;
}

export interface CameraProps {
  onClosed: () => void;
  onCapturedImages: (images: string[]) => void;
  requiredPhotos: number;
}

export interface CameraType {
  takePhoto: () => string | undefined;
  stopCamera: () => void;
}

export interface CameraContextType {
  numberOfCameras: number;
  activeDeviceId: string | undefined;
  images: string[];
  devices: MediaDeviceInfo[];
  playerRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  containerRef: React.RefObject<HTMLDivElement>;
  notSupported: boolean;
  permissionDenied: boolean;

  setNumberOfCameras: React.Dispatch<React.SetStateAction<number>>;
  setActiveDeviceId: React.Dispatch<React.SetStateAction<string | undefined>>;
  setDevices: React.Dispatch<React.SetStateAction<MediaDeviceInfo[]>>;
  addImage: (imageData: string) => void;
  removeImage: (index: number) => void;
  resetImages: () => void;
  initCameraStream: () => Promise<void>;
  takePhoto: () => string | undefined;
  stopStream: () => void;
  switchCamera: () => void;
}

export interface LayoutProps {
  images: string[];
  onSave: (dataUrl: string) => void;
  backgroundColor?: string;
}

export interface BaseLayoutProps extends LayoutProps {
  id: number;
  width: number;
  height: number;
  draw: (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => Promise<void>;
}
