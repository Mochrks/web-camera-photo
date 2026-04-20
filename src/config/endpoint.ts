/**
 * Endpoint Registry
 *
 * Organizes endpoints by service.name.method
 */

const endpoint: Record<string, any> = {
  auth: {
    login: {
      method: "post",
      url: "/users/login",
    },
    logout: {
      method: "post",
      url: "/users/logout",
    },
  },
  dashboard: {
    stats: {
      method: "get",
      url: "/dashboard/stats",
    },
  },
};

export default endpoint;
