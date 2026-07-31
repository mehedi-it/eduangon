import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

// Initialize Cloudflare context for local development
try {
  initOpenNextCloudflareForDev();
} catch {}

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
