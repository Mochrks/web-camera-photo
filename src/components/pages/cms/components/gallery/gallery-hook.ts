import { useState, useEffect, useMemo, useCallback } from "react";
import { sessionService } from "@/services/session.service";
import { GalleryFolderItem, GallerySessionItem } from "@/types/services/session";
import { toast } from "sonner";

export const useGallery = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [folders, setFolders] = useState<GalleryFolderItem[]>([]);
  const [displayCount, setDisplayCount] = useState(8); // Start smaller to test scroll
  const [selectedCustomerDetail, setSelectedCustomerDetail] = useState<GallerySessionItem[] | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const incrementAmount = 4; // Smaller increment for testing

  // 1. Fetch Folders on Mount
  useEffect(() => {
    const fetchFolders = async () => {
      try {
        setIsLoading(true);
        const response = await sessionService.session_photo.galleryFolders();
        if (response.success) {
          setFolders(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch gallery folders:", error);
        toast.error("Failed to load gallery folders");
      } finally {
        setIsLoading(false);
      }
    };

    fetchFolders();
  }, []);

  // 2. Handle Search and Filtering
  const filteredFolders = useMemo(() => {
    return folders.filter(
      (f) =>
        f.customerName.toLowerCase().includes(search.toLowerCase()) ||
        f.folderName.toLowerCase().includes(search.toLowerCase())
    );
  }, [folders, search]);

  // 3. Infinite Scroll Logic
  const visibleFolders = useMemo(() => {
    return filteredFolders.slice(0, displayCount);
  }, [filteredFolders, displayCount]);

  const hasMore = displayCount < filteredFolders.length;

  const loadMore = useCallback(() => {
    if (hasMore && !isFetchingMore) {
      setIsFetchingMore(true);
      // Simulate a small delay for smoother feel, then update count
      setTimeout(() => {
        setDisplayCount((prev) => prev + incrementAmount);
        setIsFetchingMore(false);
      }, 500);
    }
  }, [hasMore, isFetchingMore]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setDisplayCount(8); // Reset on search
  };

  // 4. Handle Opening a Folder (Customer)
  const handleOpenSession = async (folder: any) => {
    try {
      setIsDetailLoading(true);
      const customerName = folder.customerName;
      const response = await sessionService.session_photo.galleryDetail(customerName);

      if (response.success) {
        setSelectedCustomerDetail(response.data);
      } else {
        toast.error("Failed to load gallery details");
      }
    } catch (error) {
      console.error("Failed to fetch gallery detail:", error);
      toast.error("Connection error while loading details");
    } finally {
      setIsDetailLoading(false);
    }
  };

  const handleCloseSession = () => {
    setSelectedCustomerDetail(null);
  };

  return {
    sessions: visibleFolders,
    isLoading,
    isDetailLoading,
    isFetchingMore,
    viewMode,
    setViewMode,
    handleSearch,
    selectedSession: selectedCustomerDetail,
    handleOpenSession,
    handleCloseSession,
    loadMore,
    hasMore,
  };
};
