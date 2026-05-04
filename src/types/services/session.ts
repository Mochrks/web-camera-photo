import { FilterItem } from "../components/filter";
import { Frame } from "../components/frame";

export interface FilterListRequest {
  search: string;
  pagination: {
    page: number;
    limit: number;
  };
}

export interface FilterListResponse {
  success: boolean;
  data: FilterItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface FrameListRequest {
  search: string;
  pagination: {
    page: number;
    limit: number;
  };
}

export interface FrameListResponse {
  success: boolean;
  data: Frame[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PackageItem {
  id: number;
  code: string;
  name: string;
  duration_minutes: number;
  price: number;
  description: string;
}

export interface PackageListResponse {
  success: boolean;
  data: PackageItem[];
}

export interface CreateSessionRequest {
  package_id: number;
  customer_name: string;
  promo_code?: string;
}

export interface CreateSessionResponse {
  success: boolean;
  message?: string;
  data: {
    session: {
      id: number;
      sessionCode: string;
      status: string;
      requiredPhotos: number;
      customerName: string;
      durationMinutes: number;
      endsAt: string;
    };
    payment: {
      orderId: string;
      grossAmount: string;
      status: string;
      paidAt: string;
    };
  };
}

export interface SessionItem {
  id: number;
  sessionCode: string;
  customerName: string;
  packageName: string;
  packagePrice: number;
  payment: string;
  paidAt: string;
  durationMinutes: number;
  endsAt: string;
  photos: {
    id: number;
    url: string;
    type: "photo" | "frame";
    createdAt: string;
  }[];
}

export interface SessionListRequest {
  search: string;
  pagination: {
    page: number;
    limit: number;
  };
}

export interface SessionListResponse {
  success: boolean;
  data: SessionItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface LatestPhotoItem {
  sessionId: number;
  sessionCode: string;
  customerName: string;
  folderName: string;
  photoUrl: string;
  width: number;
  height: number;
  uploadedAt: string;
}

export interface LatestPhotosResponse {
  success: boolean;
  message: string;
  data: LatestPhotoItem[];
}

export interface GalleryFolderItem {
  customerName: string;
  folderName: string;
  totalSessions: number;
  thumbnailUrl: string;
  lastActivityAt: string;
}

export interface GalleryFoldersResponse {
  success: boolean;
  message: string;
  total_folders: number;
  data: GalleryFolderItem[];
}

export interface GalleryPhotoItem {
  id: number;
  photoUrl: string;
  width: number;
  height: number;
  fileSize: string;
  mimeType: string;
  displayOrder: number;
  uploadedAt: string;
}

export interface GallerySessionItem {
  sessionId: number;
  sessionCode: string;
  customerName: string;
  folderName: string;
  totalPhotos: number;
  photos: GalleryPhotoItem[];
}

export interface GalleryDetailResponse {
  success: boolean;
  message: string;
  total_sessions: number;
  data: GallerySessionItem[];
}
