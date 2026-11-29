import type { NextConfig } from "next";
import { normalizeBasePath } from "./base-path";

const basePath = normalizeBasePath(
  process.env.NEXT_PUBLIC_BASE_PATH ??
    (process.env.NODE_ENV === "production" ? "/Armada" : ""),
);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  env: {
    ARMADA_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
    localPatterns: [
      { pathname: `${basePath}/images/**` },
      { pathname: `${basePath}/logo/**` },
    ],
  },
  allowedDevOrigins: ["127.0.0.1", "192.168.1.*"],
  devIndicators: {
    position: "bottom-left",
  },
};

export default nextConfig;