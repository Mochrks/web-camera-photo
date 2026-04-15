import { useState, useCallback, useRef } from "react";
import type { ConfettiRef } from "@/components/ui/confetti";

export const useCapture = () => {
  const [selectedLayout, setSelectedLayout] = useState<number | null>(null);
  const [requiredPhotos, setRequiredPhotos] = useState(3);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [finalImage, setFinalImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const confettiRef = useRef<ConfettiRef>(null);

  const handleLayoutSelect = useCallback((layoutId: number, count: number) => {
    setSelectedLayout(layoutId);
    setRequiredPhotos(count);
    setShowCamera(true);
  }, []);

  const handleCapturedImages = useCallback((images: string[]) => {
    setCapturedImages(images);
    setShowCamera(false);
  }, []);

  const handleLayoutSave = useCallback((dataUrl: string) => {
    setFinalImage(dataUrl);
  }, []);

  const handleStartOver = useCallback(() => {
    setSelectedLayout(null);
    setCapturedImages([]);
    setFinalImage(null);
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
    handlePrint,
    handleDownload,
  };
};
