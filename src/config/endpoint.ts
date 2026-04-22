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
    register: {
      method: "post",
      url: "/users/register",
    },
    me: {
      method: "get",
      url: "/users/me",
    },
    changePassword: {
      method: "put",
      url: "/users/change-password",
    },
    updateProfile: {
      method: "put",
      url: "/users/update-profile",
    },
  },
  users: {
    list: {
      method: "post",
      url: "/users",
    },
    activate: {
      method: "put",
      url: "/users/:id/activate",
    },
    deactivate: {
      method: "put",
      url: "/users/:id/deactivate",
    },
    update: {
      method: "put",
      url: "/users/:id",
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
