/**
 * API Related Constants
 */

export const SERVICE_HOSTS = {
  auth: process.env.NEXT_PUBLIC_USER_SERVICE_URL,
  users: process.env.NEXT_PUBLIC_USER_SERVICE_URL,
  filters: process.env.NEXT_PUBLIC_SESSION_SERVICE_URL,
  frames: process.env.NEXT_PUBLIC_SESSION_SERVICE_URL,
  dashboard: process.env.NEXT_PUBLIC_DASHBOARD_SERVICE_URL,
  package: process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL,
  promo: process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL,
  session_photo: process.env.NEXT_PUBLIC_SESSION_SERVICE_URL,
  socket_notification: process.env.NEXT_PUBLIC_SOCKET_URL,
};
