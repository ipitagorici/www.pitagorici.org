import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['10.0.0.139'],
  images: {
    remotePatterns: [new URL('https://live.staticflickr.com/**')]
}};

export default nextConfig;
