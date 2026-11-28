import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
// GitHub Pages build (set by .github/workflows/deploy.yml): plain static files in ./out
const pages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(pages ? { output: "export", images: { unoptimized: true } } : {}),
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
