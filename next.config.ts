import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Explicitly set Turbopack root so Next.js doesn't infer the monorepo root incorrectly
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
