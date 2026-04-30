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
