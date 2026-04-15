import apiClient, { getBaseUrl, buildMockRequestConfig } from "@/services/config";
import endpoint from "@/services/endpoint";
import { EndpointConfig } from "@/types/api";

/**
 * Builds a URL by replacing path parameters (e.g., :id) with values from query object.
 */
export const urlBuilder = ({ query, urlApi }: { query?: Record<string, any>; urlApi: string }) => {
  if (query)
    return Object.keys(query).reduce(
      (url, key) => url?.replace(`:${key}`, query[key]) ?? "",
      urlApi
    );
  return urlApi;
};

/**
 * Centralized API helper function.
 *
 * Usage: API('agreement.add.saveBoc', { data: { ... } })
 */
export const API = (...args: any[]) => {
  const [urlPath, params] = args;
  const parts = urlPath.split(".");

  // Resolve the endpoint configuration from the nested object
  let endpoints: EndpointConfig | any = endpoint;
  for (const part of parts) {
    endpoints = endpoints?.[part];
  }

  if (!endpoints) {
    throw new Error(`Endpoint not found for path: ${urlPath}`);
  }

  const context = { ...endpoints, ...params };

  const baseType = endpoints?.baseType;
  const isMock = endpoints?.isMock;
  context.baseURL = getBaseUrl(baseType, isMock);

  const urlTemp = endpoints?.url;
  context.url = urlBuilder({ ...params, urlApi: urlTemp });

  context.isMock = isMock;
  buildMockRequestConfig(context);

  return apiClient(context);
};
