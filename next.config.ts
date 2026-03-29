import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "pennyappeal.ca", pathname: "/**" },
      { protocol: "https", hostname: "www.pennyappeal.ca", pathname: "/**" },
      { protocol: "https", hostname: "confirmedc.com", pathname: "/**" },
      { protocol: "https", hostname: "www.confirmedc.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "infinitehomecomfort.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.infinitehomecomfort.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "instadermmdclinics.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.instadermmdclinics.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "palevioletred-quetzal-629835.hostingersite.com",
        pathname: "/wp-content/**",
      },
      {
        protocol: "https",
        hostname: "s.wordpress.com",
        pathname: "/mshots/**",
      },
    ],
  },
};

export default nextConfig;
