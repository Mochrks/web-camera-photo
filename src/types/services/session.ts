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
