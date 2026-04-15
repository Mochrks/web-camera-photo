/**
 * API Related Constants
 */

export const BASE_TYPE_CODE_MAP: Record<string, string> = {
  auth: "/auth-service",
};

export const SERVICE_HOST = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
export const SERVICE_MOCK = "https://wso2-gw.cloudias79.com/los-mock-dev/v1";
