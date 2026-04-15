import { AxiosError } from "axios";

/**
 * Custom API Error Structure
 */
export interface CustomError {
  message: string;
  status: number | null;
  data: any;
  dataNonJson: any;
  rawError: AxiosError | Error | any;
}

/**
 * Endpoints Context Style (Used by API helper)
 */
export interface EndpointConfig {
  baseType?: string;
  method: string;
  url: string;
  isMock?: boolean;
}
