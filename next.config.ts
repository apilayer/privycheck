import type { NextConfig } from "next";
import { BASE_PATH } from "./app/lib/basePath";

const nextConfig: NextConfig = {
  // Served under a sub-path in production (NEXT_PUBLIC_BASE_PATH); empty locally.
  basePath: BASE_PATH,
};

export default nextConfig;
