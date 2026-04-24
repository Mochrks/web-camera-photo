import { API } from "@/helpers/api";
import { FilterItem } from "@/types/components/filter";
import { GenericResponse } from "@/types/services/auth";
import {
  FilterListRequest,
  FilterListResponse,
  FrameListRequest,
  FrameListResponse,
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
};

// Backward compatibility
export const filterService = sessionService.filters;
export const frameService = sessionService.frames;
