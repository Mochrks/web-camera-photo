import { useState, useCallback, useRef, useEffect } from "react";
import type { ConfettiRef } from "@/components/ui/confetti";
import { useSession } from "@/context/session/SessionContext";
import { useRouter } from "next/navigation";
import { sessionService } from "@/services/session.service";
import { toast } from "sonner";

export const useCapture = () => {
  const { timeLeft, isActive, sessionId } = useSession();
  const [selectedLayout, setSelectedLayout] = useState<number | null>(null);
  const [requiredPhotos, setRequiredPhotos] = useState(3);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [finalImage, setFinalImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [retakeIndex, setRetakeIndex] = useState<number | null>(null);
  const [originalFinalImage, setOriginalFinalImage] = useState<string | null>(null);
  const confettiRef = useRef<ConfettiRef>(null);
  const router = useRouter();

  // Helper to convert data URL to Blob
  const dataURLtoBlob = (dataurl: string) => {
    const arr = dataurl.split(",");
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch) return null;
    const mime = mimeMatch[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  };

  useEffect(() => {
    if (!isActive) {
      router.push("/package");
    }
  }, [isActive, router]);

  // Fireworks Confetti Effect when generation finishes
  useEffect(() => {
    if (isFinished && finalImage) {
      const duration = 6000;
      const animationEnd = Date.now() + duration;
      const defaults = {
        startVelocity: 35,
        spread: 360,
        ticks: 300,
        zIndex: 0,
        gravity: 0.7,
        scalar: 1.2,
      };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: NodeJS.Timeout = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 80 * (timeLeft / duration);
        // 1. Fireworks from left
        confettiRef.current?.fire({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        });

        // 2. Fireworks from right
        confettiRef.current?.fire({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        });

        // 3. Falling from top to bottom
        confettiRef.current?.fire({
          ...defaults,
          particleCount: particleCount * 1.5, // slightly more for top
          startVelocity: 5,
          gravity: 0.5,
          ticks: 400,
          origin: { x: Math.random(), y: -0.1 },
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isFinished, finalImage]);

  const handleLayoutSelect = useCallback((layoutId: number, count: number) => {
    setSelectedLayout(layoutId);
    setRequiredPhotos(count);
    setShowCamera(true);
  }, []);

  const handleLaunchStudio = useCallback(() => {
    setShowCamera(true);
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
    setOriginalFinalImage(dataUrl);
  }, []);

  const handleStartOver = useCallback(() => {
    setSelectedLayout(null);
    setCapturedImages([]);
    setFinalImage(null);
    setOriginalFinalImage(null);
    setShowCamera(false);
    setRetakeIndex(null);
    setIsFinished(false);
  }, []);

  const handleRetake = useCallback(() => {
    setCapturedImages([]);
    setFinalImage(null);
    setOriginalFinalImage(null);
    setShowCamera(true);
    setRetakeIndex(null);
  }, []);

  const handleRetakeSpecific = useCallback((index: number) => {
    setRetakeIndex(index);
    setShowCamera(true);
    setFinalImage(null);
    setOriginalFinalImage(null);
    setIsFinished(false);
  }, []);

  const handleFinish = async () => {
    console.log("🛠 Debug Finish:", {
      sessionId,
      hasFinalImage: !!finalImage,
      photoCount: capturedImages.length,
    });

    if (!sessionId) {
      toast.error("Session ID is missing. Please restart from the package page.");
      return;
    }
    if (!finalImage) {
      toast.error("Final layout is still generating. Please wait a second.");
      return;
    }
    if (capturedImages.length === 0) {
      toast.error("No photos captured. Please take photos first.");
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();

      // 1. Append captured individual images
      capturedImages.forEach((img, index) => {
        const blob = dataURLtoBlob(img);
        if (blob) {
          formData.append("photos", blob, `photo_${index + 1}.jpg`);
        }
      });

      // 2. Append final layout frame
      const frameBlob = dataURLtoBlob(finalImage);
      if (frameBlob) {
        formData.append("photos", frameBlob, `frame_result.jpg`);
      }

      // Retrieve selectedFilter ID and selectedLayout (frame ID)
      let filterId = 1;
      try {
        const storedFilter = localStorage.getItem("selectedFilter");
        if (storedFilter) {
          const parsed = JSON.parse(storedFilter);
          if (parsed && typeof parsed.id !== "undefined") {
            filterId = parsed.id;
          }
        }
      } catch (e) {
        console.error("Failed to parse selectedFilter from localStorage", e);
      }

      const frameId = selectedLayout ?? 1;

      const response = await sessionService.session_photo.uploadPhotos(
        sessionId,
        frameId,
        filterId,
        formData
      );

      if (response.success) {
        setIsFinished(true);
        toast.success("Photos generated successfully!");
      } else {
        toast.error("Failed to upload photos. Please try again.");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Upload error. Please check your connection.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleEditorSave = async (filteredImageUrl: string, filterId?: number) => {
    if (!sessionId) {
      toast.error("Session ID is missing.");
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();

      // 1. Append captured individual images
      capturedImages.forEach((img, index) => {
        const blob = dataURLtoBlob(img);
        if (blob) {
          formData.append("photos", blob, `photo_${index + 1}.jpg`);
        }
      });

      // 2. Append the new filtered layout image
      const frameBlob = dataURLtoBlob(filteredImageUrl);
      if (frameBlob) {
        formData.append("photos", frameBlob, `frame_result.jpg`);
      }

      // If no filterId is passed or it is undefined, fallback to standard or stored filter ID
      const resolvedFilterId = filterId ?? 8;
      const frameId = selectedLayout ?? 1;

      console.log("📸 Editor Save - Uploading photos with:", {
        sessionId,
        frameId,
        filterId: resolvedFilterId,
      });

      const response = await sessionService.session_photo.uploadPhotos(
        sessionId,
        frameId,
        resolvedFilterId,
        formData
      );

      if (response.success) {
        setFinalImage(filteredImageUrl);
        setIsEditing(false);
        toast.success("Photos updated successfully!");
      } else {
        toast.error("Failed to update photos. Please try again.");
      }
    } catch (error) {
      console.error("Editor upload failed:", error);
      toast.error("Upload error. Please check your connection.");
    } finally {
      setIsUploading(false);
    }
  };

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
    handleEditorSave,
    handlePrint,
    handleDownload,
    handleDownloadGif,
    handleLaunchStudio,
    timeLeft,
    isTimerActive: isActive,
    isFinished,
    isUploading,
    retakeIndex,
    originalFinalImage,
  };
};
