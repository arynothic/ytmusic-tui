import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The repo root has its own lockfile (the CLI uses pnpm); pin the root to this folder.
  outputFileTracingRoot: path.resolve(import.meta.dirname),
};
export default nextConfig;
