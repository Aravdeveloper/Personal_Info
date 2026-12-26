import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH=/Personal_Info for GitHub Pages; leave unset for a root domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
