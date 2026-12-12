import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/posts/products",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/releases",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/paritto-feed",
        destination: "/products/feed",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
