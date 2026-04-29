import { API } from "@/helpers/api";
import { PricingPackage } from "@/types/components/package";
import { GenericResponse } from "@/types/services/auth";
import {
  PackageListRequest,
  PackageListResponse,
  PackageDetailResponse,
  PromoListRequest,
  PromoListResponse,
  PromoDetailResponse,
} from "@/types/services/payment";

/**
 * Payment Service (Packages)
 */
export const paymentService = {
  packages: {
    list: async (payload: PackageListRequest): Promise<PackageListResponse> => {
      const response = await API("package.list", {
        data: payload,
      });
      return response.data;
    },

    upsert: async (payload: Partial<PricingPackage>): Promise<GenericResponse> => {
      const response = await API("package.upsert", {
        data: payload,
      });
      return response.data;
    },

    get: async (id: number): Promise<PackageDetailResponse> => {
      const response = await API("package.get", {
        query: { id },
      });
      return response.data;
    },

    delete: async (id: number): Promise<GenericResponse> => {
      const response = await API("package.delete", {
        query: { id },
      });
      return response.data;
    },

    activate: async (id: number): Promise<GenericResponse> => {
      const response = await API("package.active", {
        query: { id },
      });
      return response.data;
    },

    inactivate: async (id: number): Promise<GenericResponse> => {
      const response = await API("package.inactive", {
        query: { id },
      });
      return response.data;
    },
  },
  promos: {
    list: async (payload: PromoListRequest): Promise<PromoListResponse> => {
      const response = await API("promo.list", {
        data: payload,
      });
      return response.data;
    },

    upsert: async (payload: FormData): Promise<GenericResponse> => {
      const response = await API("promo.upsert", {
        data: payload,
      });
      return response.data;
    },

    get: async (id: number): Promise<PromoDetailResponse> => {
      const response = await API("promo.get", {
        query: { id },
      });
      return response.data;
    },

    delete: async (id: number): Promise<GenericResponse> => {
      const response = await API("promo.delete", {
        query: { id },
      });
      return response.data;
    },

    activate: async (id: number): Promise<GenericResponse> => {
      const response = await API("promo.active", {
        query: { id },
      });
      return response.data;
    },

    inactivate: async (id: number): Promise<GenericResponse> => {
      const response = await API("promo.inactive", {
        query: { id },
      });
      return response.data;
    },

    getBannerUrl: (filename: string): string => {
      // Build banner URL using the endpoint config
      const baseUrl = process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL;
      return `${baseUrl}/promos/banner/${filename}`;
    },
  },
};

export const packageService = paymentService.packages;
export const promoService = paymentService.promos;
