/**
 * Endpoint Registry
 *
 * Organizes endpoints by service.name.method
 */

const endpoint: Record<string, any> = {
  auth: {
    login: {
      baseType: "auth",
      method: "post",
      url: "/v1/login",
    },
    logout: {
      baseType: "auth",
      method: "post",
      url: "/v1/logout",
    },
  },
};

export default endpoint;
