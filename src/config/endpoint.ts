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
  filters: {
    list: {
      method: "post",
      url: "/filters/list",
    },
    all: {
      method: "get",
      url: "/filters/all",
    },
    create: {
      method: "post",
      url: "/filters/create",
    },
    delete: {
      method: "delete",
      url: "/filters/delete/:id",
    },
  },
  frames: {
    list: {
      method: "post",
      url: "/frames/list",
    },
    create: {
      method: "post",
      url: "/frames/create",
    },
    delete: {
      method: "delete",
      url: "/frames/delete/:id",
    },
  },
  dashboard: {
    summary: {
      method: "get",
      url: "/dashboard/summary",
    },
    transactions: {
      method: "post",
      url: "/dashboard/transactions",
    },
  },
  package: {
    list: {
      method: "post",
      url: "/packages/list",
    },
    upsert: {
      method: "post",
      url: "/packages/upsert",
    },
    get: {
      method: "get",
      url: "/packages/:id",
    },
    delete: {
      method: "delete",
      url: "/packages/:id",
    },
    active: {
      method: "put",
      url: "/packages/active/:id",
    },
    inactive: {
      method: "put",
      url: "/packages/inactive/:id",
    },
  },
  promo: {
    list: {
      method: "post",
      url: "/promos/list",
    },
    upsert: {
      method: "post",
      url: "/promos/upsert",
    },
    get: {
      method: "get",
      url: "/promos/:id",
    },
    delete: {
      method: "delete",
      url: "/promos/:id",
    },
    banner: {
      method: "get",
      url: "/promos/banner/:filename",
    },
    active: {
      method: "put",
      url: "/promos/active/:id",
    },
    inactive: {
      method: "put",
      url: "/promos/inactive/:id",
    },
  },
  session_photo: {
    getByCode: {
      method: "get",
      url: "/promos/:code",
    },
    packages: {
      method: "get",
      url: "/packages/list",
    },
    createSession: {
      method: "post",
      url: "/sessions/create",
    },
    uploadPhotos: {
      method: "post",
      url: "/sessions/:id/:frameId/:filterId/upload-photos",
    },
    list: {
      method: "post",
      url: "/sessions/list",
    },
    latestPhotos: {
      method: "get",
      url: "/sessions/latest-photos",
    },
    galleryFolders: {
      method: "get",
      url: "/sessions/gallery/folders",
    },
    galleryDetail: {
      method: "get",
      url: "/sessions/gallery/:customerName",
    },
  },
};

export default endpoint;
