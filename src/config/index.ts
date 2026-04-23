import axios, { AxiosError } from "axios";
import { getCookie, removeCookie } from "@/helpers/cookie";
import { BASE_TYPE_CODE_MAP, SERVICE_HOST, SERVICE_MOCK } from "@/constants/api";
import { CustomError } from "@/types/api";

/**
 * Advanced Axios Configuration
 */

const convertToBaseTypeCode = (endpointName: string): string => {
  if (!endpointName) return "";
  return BASE_TYPE_CODE_MAP[endpointName] || `/${endpointName}-service`;
};

export const getBaseUrl = (baseType?: string, isMock?: boolean) => {
  const baseUrl = isMock ? SERVICE_MOCK : SERVICE_HOST;
  return baseUrl + convertToBaseTypeCode(baseType || "");
};

const getCorsProxyUrl = (url: string): string => {
  if (typeof globalThis.window === "undefined") {
    return url;
  }
  return `/api/proxy?url=${encodeURIComponent(url)}`;
};

export const buildMockRequestConfig = (config: any) => {
  if (config.isMock) {
    const fullUrl = `${config.baseURL}${config.url}`;
    config.url = getCorsProxyUrl(fullUrl);
    config.baseURL = "";
    config.withCredentials = false;
  }
  return config;
};

const apiClient = axios.create({
  baseURL: SERVICE_HOST,
  timeout: 15000, // 15 seconds timeout
  headers: {
    "Accept-Language": "id",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest", // Helps prevent CSRF
  },
  // CSRF Protection (Axios built-in)
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
});

apiClient.interceptors.request.use(
  (config) => {
    // If data is FormData, remove Content-Type to let browser set it with boundary
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    const auth = getCookie("token");
    const idToken = getCookie("userId");

    if (auth) {
      config.headers.Authorization = `Bearer ${auth}`;
    }
    if (idToken) {
      config.headers["X-ID-TOKEN"] = idToken;
    }
    return config;
  },
  (err) => Promise.reject(new Error(err.message ?? "Request error"))
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    let customError: CustomError = {
      data: null,
      dataNonJson: null,
      message: "Unknown error",
      rawError: error,
      status: null,
    };

    if (error.response) {
      const responseType = error.config?.responseType || error.response.config?.responseType;
      const isNonJsonResponse =
        responseType && responseType !== "json" && responseType !== undefined;

      let responseData = error.response.data;
      let convertedData = null;

      if (isNonJsonResponse) {
        try {
          if (responseData instanceof Blob) {
            const text = await responseData.text();
            convertedData = JSON.parse(text);
          } else if (responseData instanceof ArrayBuffer) {
            const text = new TextDecoder().decode(responseData);
            convertedData = JSON.parse(text);
          } else if (typeof responseData === "string") {
            convertedData = JSON.parse(responseData);
          } else {
            convertedData = responseData;
          }
        } catch (parseError) {
          convertedData = responseData;
          console.warn("Failed to convert non-JSON response to JSON:", parseError);
        }
      } else {
        convertedData = responseData;
      }

      customError = {
        data: convertedData,
        dataNonJson: isNonJsonResponse ? responseData : null,
        message:
          (convertedData as any)?.errorDetail ||
          (convertedData as any)?.detail ||
          (convertedData as any)?.message ||
          error.message,
        rawError: error,
        status: error.response.status,
      };

      if (error.response.status === 401 || error.response.status === 403) {
        // Don't redirect/reload if the error is from the login endpoint itself
        const isAuthEndpoint =
          error.config?.url?.includes("/login") || error.config?.url?.includes("/register");
        const isAtLoginPage =
          typeof window !== "undefined" && window.location.pathname === "/login";

        if (typeof window !== "undefined" && !isAuthEndpoint && !isAtLoginPage) {
          localStorage.clear();
          localStorage.setItem("Unautorized", (convertedData as any)?.message ?? "Expired Token");
          removeCookie("token");
          removeCookie("userId");
          window.location.replace("/login");
        }
      }
    } else if (error.request) {
      customError = {
        data: null,
        dataNonJson: null,
        message: "No response from server",
        rawError: error,
        status: null,
      };
    } else {
      customError = {
        data: null,
        dataNonJson: null,
        message: error.message,
        rawError: error,
        status: null,
      };
    }
    return Promise.reject(customError);
  }
);

export default apiClient;
