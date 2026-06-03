import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Avoid stale HTML on Vercel after deploys
  generateBuildId: async () => {
    return process.env.VERCEL_GIT_COMMIT_SHA ?? `build-${Date.now()}`;
  },
};

export default nextConfig;
