import { useState, useEffect } from "react";
import { sessionService } from "@/services/session.service";

export const useLanding = () => {
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLatestPhotos = async () => {
      try {
        setIsLoading(true);
        const response = await sessionService.session_photo.latestPhotos();

        if (response.success && response.data.length > 0) {
          const apiImages = response.data.map((item) => item.photoUrl);
          setImages(apiImages);
        }
      } catch (error) {
        console.error("Failed to fetch latest photos:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLatestPhotos();
  }, []);

  return {
    images,
    isLoading,
  };
};
