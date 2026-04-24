/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: [
      "photoshopdesire.com",
      "images.unsplash.com",
      "localhost",
      "session-photo-service.onrender.com",
      "user-service-t64z.onrender.com",
    ],
  },
};

module.exports = nextConfig;
