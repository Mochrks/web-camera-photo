import { useState, useCallback, useRef, useEffect } from "react";
import type { ConfettiRef } from "@/components/ui/confetti";

export const useCapture = () => {
  const [selectedLayout, setSelectedLayout] = useState<number | null>(null);
  const [requiredPhotos, setRequiredPhotos] = useState(3);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [finalImage, setFinalImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isTimerActive, setIsTimerActive] = useState(true); // Start immediately
  const [isFinished, setIsFinished] = useState(false);
  const [retakeIndex, setRetakeIndex] = useState<number | null>(null);
  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerActive && timeLeft > 0 && !finalImage) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, timeLeft, finalImage]);

  const handleLayoutSelect = useCallback((layoutId: number, count: number) => {
    setSelectedLayout(layoutId);
    setRequiredPhotos(count);
    setShowCamera(true);
  }, []);

  const handleLaunchStudio = useCallback(() => {
    setShowCamera(true);
    setIsTimerActive(true);
  }, []);

  const handleCapturedImages = useCallback(
    (images: string[]) => {
      if (retakeIndex !== null) {
        setCapturedImages((prev) => {
          const next = [...prev];
          next[retakeIndex] = images[0];
          return next;
        });
        setRetakeIndex(null);
      } else {
        setCapturedImages(images);
      }
      setShowCamera(false);
    },
    [retakeIndex]
  );

  const handleLayoutSave = useCallback((dataUrl: string) => {
    setFinalImage(dataUrl);
  }, []);

  const handleStartOver = useCallback(() => {
    setSelectedLayout(null);
    setCapturedImages([]);
    setFinalImage(null);
    setTimeLeft(600);
    setIsTimerActive(true);
    setShowCamera(false);
    setRetakeIndex(null);
    setIsFinished(false);
  }, []);

  const handleRetake = useCallback(() => {
    setCapturedImages([]);
    setFinalImage(null);
    setShowCamera(true);
    setRetakeIndex(null);
  }, []);

  const handleRetakeSpecific = useCallback((index: number) => {
    setRetakeIndex(index);
    setShowCamera(true);
    setFinalImage(null);
    setIsFinished(false);
  }, []);

  const handleFinish = useCallback(() => {
    setIsFinished(true);
  }, []);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow && finalImage) {
      printWindow.document.write(`
                <html>
                    <head>
                        <title>Print Photo Booth</title>
                        <style>
                            body { margin: 0; display: flex; align-items: center; justify-content: center; height: 100vh; background: white; }
                            img { max-width: 100%; max-height: 100%; object-fit: contain; }
                            @page { size: auto; margin: 0; }
                        </style>
                    </head>
                    <body>
                        <img src="${finalImage}" onload="window.print(); window.close();" />
                    </body>
                </html>
            `);
      printWindow.document.close();
    }
  };

  const handleDownloadGif = async () => {
    if (capturedImages.length === 0) return;

    // We'll use a dynamic import for gifshot to avoid bloat
    try {
      const gifshot = (await import("gifshot")).default;
      gifshot.createGIF(
        {
          images: capturedImages,
          gifWidth: 400,
          gifHeight: 600,
          interval: 0.5,
        },
        (obj: { error: boolean; image: string }) => {
          if (!obj.error) {
            const link = document.createElement("a");
            link.href = obj.image;
            link.download = `photobooth-gif-${Date.now()}.gif`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }
        }
      );
    } catch (error) {
      console.error("Failed to generate GIF:", error);
      // Fallback: download last image if gifshot fails
      handleDownload();
    }
  };

  const handleDownload = () => {
    if (finalImage) {
      const link = document.createElement("a");
      link.href = finalImage;
      link.download = `photobooth-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return {
    selectedLayout,
    setSelectedLayout,
    requiredPhotos,
    showCamera,
    setShowCamera,
    capturedImages,
    finalImage,
    setFinalImage,
    isEditing,
    setIsEditing,
    confettiRef,
    handleLayoutSelect,
    handleCapturedImages,
    handleLayoutSave,
    handleStartOver,
    handleRetake,
    handleRetakeSpecific,
    handleFinish,
    handlePrint,
    handleDownload,
    handleDownloadGif,
    handleLaunchStudio,
    timeLeft,
    isTimerActive,
    isFinished,
    retakeIndex,
  };
};
