import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // Netlify sets NETLIFY=true during its builds; the contact form then submits to Netlify Forms.
    NEXT_PUBLIC_NETLIFY: process.env.NETLIFY === "true" ? "true" : "",
  },
  webpack: (config) => {
    config.resolve.alias["@"] = root;
    return config;
  },
};
export default nextConfig;
