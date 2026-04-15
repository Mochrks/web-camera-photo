import Cookies from "js-cookie";

/**
 * Cookie Helpers
 */

export const getCookie = (name: string) => {
  return Cookies.get(name);
};

export const setCookie = (name: string, value: string, options?: Cookies.CookieAttributes) => {
  Cookies.set(name, value, { ...options, secure: true, sameSite: "strict" });
};

export const removeCookie = (name: string) => {
  Cookies.remove(name);
};
