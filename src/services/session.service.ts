import { API } from "@/helpers/api";
import { FilterItem } from "@/types/components/filter";
import { GenericResponse } from "@/types/services/auth";
import { PromoDetailResponse } from "@/types/services/payment";
import {
  FilterListRequest,
  FilterListResponse,
  FrameListRequest,
  FrameListResponse,
  PackageListResponse,
  CreateSessionRequest,
  CreateSessionResponse,
  SessionListRequest,
  SessionListResponse,
  LatestPhotosResponse,
  GalleryFoldersResponse,
  GalleryDetailResponse,
} from "@/types/services/session";

/**
 * Session Service (Filters & Frames)
 */
export const sessionService = {
  // Filters
  filters: {
    list: async (payload: FilterListRequest): Promise<FilterListResponse> => {
      const response = await API("filters.list", {
        data: payload,
      });
      return response.data;
    },

    all: async (): Promise<any> => {
      const response = await API("filters.all");
      return response.data;
    },

    create: async (payload: Partial<FilterItem>): Promise<GenericResponse> => {
      const response = await API("filters.create", {
        data: payload,
      });
      return response.data;
    },

    delete: async (id: number): Promise<GenericResponse> => {
      const response = await API("filters.delete", {
        query: { id },
      });
      return response.data;
    },
  },

  // Frames
  frames: {
    list: async (payload: FrameListRequest): Promise<FrameListResponse> => {
      const response = await API("frames.list", {
        data: payload,
      });
      return response.data;
    },

    create: async (payload: FormData): Promise<GenericResponse> => {
      const response = await API("frames.create", {
        data: payload,
      });
      return response.data;
    },

    delete: async (id: number): Promise<GenericResponse> => {
      const response = await API("frames.delete", {
        query: { id },
      });
      return response.data;
    },
  },
  // New Session Photo API
  session_photo: {
    packages: async (): Promise<PackageListResponse> => {
      const response = await API("session_photo.packages");
      return response.data;
    },
    create: async (payload: CreateSessionRequest): Promise<CreateSessionResponse> => {
      const response = await API("session_photo.createSession", {
        data: payload,
      });
      return response.data;
    },
    uploadPhotos: async (
      id: string,
      frameId: string | number,
      filterId: string | number,
      formData: FormData
    ): Promise<GenericResponse> => {
      const response = await API("session_photo.uploadPhotos", {
        query: { id, frameId, filterId },
        data: formData,
      });
      return response.data;
    },
    list: async (payload: SessionListRequest): Promise<SessionListResponse> => {
      const response = await API("session_photo.list", {
        data: payload,
      });
      return response.data;
    },
    latestPhotos: async (): Promise<LatestPhotosResponse> => {
      const response = await API("session_photo.latestPhotos");
      return response.data;
    },
    galleryFolders: async (): Promise<GalleryFoldersResponse> => {
      const response = await API("session_photo.galleryFolders");
      return response.data;
    },
    galleryDetail: async (customerName: string): Promise<GalleryDetailResponse> => {
      const response = await API("session_photo.galleryDetail", {
        query: { customerName },
      });
      return response.data;
    },
    getByCode: async (code: string): Promise<PromoDetailResponse> => {
      const response = await API("session_photo.getByCode", {
        query: { code },
      });
      return response.data;
    },
  },
};

// Backward compatibility
export const filterService = sessionService.filters;
export const frameService = sessionService.frames;
