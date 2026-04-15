import { useEffect, useImperativeHandle } from "react";
import { useCamera } from "@/components/camera/camera-provider/index";
import { CameraViewProps } from "@/types/components/camera";

export const useCameraView = (props: CameraViewProps, ref: React.ForwardedRef<any>) => {
  const {
    playerRef,
    canvasRef,
    containerRef,
    notSupported,
    permissionDenied,
    activeDeviceId,
    initCameraStream,
    takePhoto,
    stopStream,
  } = useCamera();

  useImperativeHandle(ref, () => ({
    takePhoto,
    stopCamera: stopStream,
  }));

  useEffect(() => {
    async function init() {
      await initCameraStream();
    }
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDeviceId]);

  return {
    playerRef,
    canvasRef,
    containerRef,
    notSupported,
    permissionDenied,
    videoReadyCallback: props.videoReadyCallback,
  };
};
