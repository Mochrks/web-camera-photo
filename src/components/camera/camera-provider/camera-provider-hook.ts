import { useRef, useState, useCallback, useMemo } from "react";
import { defaultErrorMessages } from "@/types/components/camera";

export const useCameraProviderLogic = () => {
  const [activeDeviceId, setActiveDeviceId] = useState<string | undefined>(undefined);
  const [images, setImages] = useState<string[]>([]);
  const [numberOfCameras, setNumberOfCameras] = useState(0);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const playerRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [notSupported, setNotSupported] = useState<boolean>(false);
  const [permissionDenied, setPermissionDenied] = useState<boolean>(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const stopStream = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      if (playerRef.current) {
        playerRef.current.srcObject = null;
      }
    }
  }, [stream]);

  const handleError = useCallback((error: Error) => {
    console.error(error);
    if (error.name === "PermissionDeniedError" || error.name === "NotAllowedError") {
      setPermissionDenied(true);
    } else {
      setNotSupported(true);
    }
  }, []);

  const handleSuccess = useCallback(
    (stream: MediaStream) => {
      navigator.mediaDevices.enumerateDevices().then((mediaDevice) => {
        const devices = mediaDevice.filter((i) => i.kind === "videoinput");
        setNumberOfCameras(devices.length);
        setDevices(devices);
        if (!activeDeviceId) {
          setActiveDeviceId(devices[0]?.deviceId);
        }
      });

      return stream;
    },
    [activeDeviceId]
  );

  const initCameraStream = useCallback(async () => {
    stopStream();
    if (!navigator.mediaDevices?.getUserMedia) {
      console.error("Camera API not available");
      setNotSupported(true);
      return;
    }

    try {
      const videoStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          deviceId: activeDeviceId ? { exact: activeDeviceId } : undefined,
          width: { min: 640, ideal: 1920 },
          height: { min: 400, ideal: 1080 },
          aspectRatio: { ideal: 1.7777777778 },
        },
      });

      setStream(handleSuccess(videoStream));
      if (playerRef.current) {
        playerRef.current.srcObject = videoStream;
      }
    } catch (error: any) {
      handleError(error);
    }
  }, [activeDeviceId, stopStream, handleSuccess, handleError]);

  const takePhoto = useCallback((): string | undefined => {
    if (
      !playerRef.current ||
      !canvasRef.current ||
      !playerRef.current?.videoWidth ||
      !playerRef.current?.videoHeight ||
      !containerRef.current?.offsetWidth ||
      !containerRef.current?.offsetHeight
    )
      return;

    const playerWidth = playerRef.current.videoWidth;
    const playerHeight = playerRef.current.videoHeight;
    const playerAR = playerWidth / playerHeight;

    const canvasWidth = containerRef.current.offsetWidth;
    const canvasHeight = containerRef.current.offsetHeight;
    const canvasAR = canvasWidth / canvasHeight;

    let sX, sY, sW, sH;

    if (playerAR > canvasAR) {
      sH = playerHeight;
      sW = playerHeight * canvasAR;
      sX = (playerWidth - sW) / 2;
      sY = 0;
    } else {
      sW = playerWidth;
      sH = playerWidth / canvasAR;
      sX = 0;
      sY = (playerHeight - sH) / 2;
    }

    canvasRef.current.width = sW;
    canvasRef.current.height = sH;

    const context = canvasRef.current.getContext("2d");
    if (context && playerRef.current) {
      context.drawImage(playerRef.current, sX, sY, sW, sH, 0, 0, sW, sH);
    }

    return canvasRef.current.toDataURL("image/jpeg");
  }, []);

  const addImage = useCallback((imageData: string) => {
    setImages((prevImages) => [...prevImages, imageData]);
  }, []);

  const removeImage = useCallback((index: number) => {
    setImages((prevImages) => prevImages.filter((_, i) => i !== index));
  }, []);

  const resetImages = useCallback(() => {
    setImages([]);
  }, []);

  const switchCamera = useCallback(() => {
    if (numberOfCameras < 1) {
      throw new Error(defaultErrorMessages.noCameraAccessible);
    }
    const nextDevice = devices.find((device) => device.deviceId !== activeDeviceId);
    if (nextDevice) {
      setActiveDeviceId(nextDevice.deviceId);
    }
  }, [activeDeviceId, devices, numberOfCameras]);

  const value = useMemo(
    () => ({
      numberOfCameras,
      activeDeviceId,
      images,
      devices,
      playerRef,
      canvasRef,
      containerRef,
      notSupported,
      permissionDenied,
      setNumberOfCameras,
      setActiveDeviceId,
      setDevices,
      addImage,
      removeImage,
      resetImages,
      initCameraStream,
      takePhoto,
      stopStream,
      switchCamera,
    }),
    [
      numberOfCameras,
      activeDeviceId,
      images,
      devices,
      notSupported,
      permissionDenied,
      addImage,
      removeImage,
      resetImages,
      initCameraStream,
      takePhoto,
      stopStream,
      switchCamera,
    ]
  );

  return value;
};
