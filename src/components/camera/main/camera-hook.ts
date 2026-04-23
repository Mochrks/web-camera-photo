import { useRef, useState, useEffect, useCallback } from "react";
import { useCamera } from "@/components/camera/camera-provider/index";
import { CameraProps, CameraType } from "@/types/components/camera";

export const useCameraLogic = ({ onClosed, onCapturedImages, requiredPhotos }: CameraProps) => {
  const camera = useRef<CameraType>(null as any);
  const { addImage, stopStream, switchCamera, resetImages } = useCamera();
  const [sessionImages, setSessionImages] = useState<string[]>([]);
  const [photoCount, setPhotoCount] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timerDuration, setTimerDuration] = useState(3);
  const [showFlash, setShowFlash] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [timerCount, setTimerCount] = useState(0);
  const [flashMode, setFlashMode] = useState<"auto" | "on" | "off">("auto");
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);

  const isCapturingFinished = sessionImages.length === requiredPhotos && requiredPhotos > 0;

  useEffect(() => {
    resetImages();
  }, [resetImages]);

  useEffect(() => {
    if (isCapturingFinished) {
      const timeout = setTimeout(() => {
        onCapturedImages(sessionImages);
      }, 1200);
      return () => clearTimeout(timeout);
    }
  }, [isCapturingFinished, sessionImages, onCapturedImages]);

  const processCapture = useCallback(
    (cameraRef: React.RefObject<CameraType>) => {
      const imageData = cameraRef.current?.takePhoto();
      if (!imageData) {
        setShowFlash(false);
        return;
      }

      setLastPhoto(imageData);
      setTimeout(() => setLastPhoto(null), 800);

      setSessionImages((prev) => [...prev, imageData]);
      addImage(imageData);
      setPhotoCount((prev) => prev + 1);
      setShowFlash(false);
    },
    [addImage]
  );

  const capturePhoto = useCallback(() => {
    if (!camera.current) return;

    if (flashMode === "on" || (flashMode === "auto" && Math.random() > 0.5)) {
      setShowFlash(true);
    }

    setTimeout(() => processCapture(camera), 50);
  }, [flashMode, processCapture]);

  const capturePhotoRef = useRef(capturePhoto);
  useEffect(() => {
    capturePhotoRef.current = capturePhoto;
  }, [capturePhoto]);

  const isTimerRunning = timerCount > 0;
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerCount((prev) => {
          if (prev <= 1) {
            capturePhotoRef.current();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const handleCapture = () => {
    if (photoCount < requiredPhotos && timerCount === 0) {
      if (timerActive) {
        setTimerCount(timerDuration);
      } else {
        capturePhoto();
      }
    }
  };

  const handleClose = () => {
    stopStream();
    onClosed();
  };

  return {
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
  };
};
