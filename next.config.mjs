/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the site deploys anywhere (Vercel, any static host) with no backend.
  output: "export",
  images: {
    // Required for `output: export` — the site ships no server-side image optimizer.
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
