import { PricingPackage } from "../components/package";
import { Promo } from "../components/promo";

export interface PackageListRequest {
  search: string;
  pagination: {
    page: number;
    limit: number;
  };
}

export interface PackageListResponse {
  success: boolean;
  data: PricingPackage[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PackageDetailResponse {
  success: boolean;
  data: PricingPackage;
}

export interface PromoListRequest {
  search: string;
  pagination: {
    page: number;
    limit: number;
  };
}

export interface PromoListResponse {
  status: string;
  data: Promo[];
  pagination: {
    total_data: number;
    total_pages: number;
    current_page: number;
    per_page: number;
  };
}

export interface PromoDetailResponse {
  status: string;
  data: Promo;
}
